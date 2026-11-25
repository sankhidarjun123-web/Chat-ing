
const path = require("node:path");
const fs = require("node:fs");
const { isDeepStrictEqual } = require("node:util");

require("dotenv").config({
    path: path.resolve(__dirname, "../.env"),
});

const localesDir = path.resolve(
    __dirname,
    "../src/i18n/locales"
);

// Supported languages (20)
const languages = {
    // Indian languages
    hi: "Hindi",
    bn: "Bengali",
    te: "Telugu",
    ta: "Tamil",
    mr: "Marathi",
    gu: "Gujarati",
    kn: "Kannada",
    ml: "Malayalam",
    pa: "Punjabi",
    ur: "Urdu",

    // International languages
    es: "Spanish",
    fr: "French",
    de: "German",
    pt: "Portuguese",
    ru: "Russian",
    ja: "Japanese",
    ko: "Korean",
    zh: "Simplified Chinese",
    ar: "Arabic",
    id: "Indonesian",
};

const MAX_RETRIES = 5;
const LANGUAGE_DELAY = 2000;

// Delay helper
function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

// Validate JSON structure and keys
function validateStructure(original, translated) {
    if (typeof original !== typeof translated) {
        return false;
    }

    if (original !== null && typeof original === "object") {
        if (translated === null) {
            return false;
        }

        const originalKeys = Object.keys(original).sort();
        const translatedKeys = Object.keys(translated).sort();

        if (
            JSON.stringify(originalKeys) !==
            JSON.stringify(translatedKeys)
        ) {
            return false;
        }

        return originalKeys.every((key) =>
            validateStructure(original[key], translated[key])
        );
    }

    return true;
}

// Validate interpolation placeholders
function validatePlaceholders(original, translated) {
    if (typeof original === "string") {
        if (typeof translated !== "string") {
            return false;
        }

        const getPlaceholders = (value) =>
            value.match(/\{\{.*?\}\}/g)?.sort() || [];

        return (
            JSON.stringify(getPlaceholders(original)) ===
            JSON.stringify(getPlaceholders(translated))
        );
    }

    if (
        original !== null &&
        typeof original === "object"
    ) {
        if (
            translated === null ||
            typeof translated !== "object"
        ) {
            return false;
        }

        return Object.keys(original).every((key) =>
            validatePlaceholders(original[key], translated[key])
        );
    }

    return true;
}

// Check whether an error is temporary
function isRetryableError(error) {
    const message = String(error.message || error);

    return /503|429|500|502|504|UNAVAILABLE|RESOURCE_EXHAUSTED|INTERNAL|overloaded|high demand|temporarily unavailable/i
        .test(message);
}

// Generate content with automatic retries
async function generateWithRetry(ai, language, prompt) {
    for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
        try {
            return await ai.models.generateContent({
                model: "gemini-3.5-flash-lite",
                contents: prompt,
                config: {
                    responseMimeType: "application/json",
                },
            });

        } catch (error) {
            if (
                !isRetryableError(error) ||
                attempt === MAX_RETRIES
            ) {
                throw error;
            }

            const waitTime = Math.min(
                5000 * Math.pow(2, attempt),
                60000
            );

            console.log(
                `Temporary Gemini error for ${language}.`
            );

            console.log(
                `Retrying in ${waitTime / 1000} seconds... ` +
                `(${attempt + 1}/${MAX_RETRIES})`
            );

            await delay(waitTime);
        }
    }

    throw new Error(`Unable to generate translation for ${language}`);
}

// Check whether a valid translation already exists
function isTranslationComplete(source, outputPath) {
    if (!fs.existsSync(outputPath)) {
        return false;
    }

    try {
        const existing = JSON.parse(
            fs.readFileSync(outputPath, "utf8")
        );

        const validStructure = validateStructure(
            source,
            existing
        );

        const validPlaceholders = validatePlaceholders(
            source,
            existing
        );

        if (!validStructure || !validPlaceholders) {
            return false;
        }

        // Do not treat English fallback as a completed translation
        if (isDeepStrictEqual(source, existing)) {
            return false;
        }

        return true;

    } catch {
        return false;
    }
}

// Build translation prompt
function createPrompt(source, language) {
    return `
You are an expert software localization translator.

Translate the following English JSON into ${language}.

IMPORTANT RULES:

1. Return valid JSON only.
2. Preserve every JSON key exactly.
3. Translate string values only.
4. Preserve the complete nested JSON structure.
5. Preserve placeholders such as {{name}}, {{count}}, and {{email}} exactly.
6. Preserve URLs, email addresses, technical identifiers, and brand names.
7. Use natural, conversational language.
8. Make translations appropriate for a modern chat application.
9. Do not add or remove any keys.
10. Do not translate programming identifiers.
11. Use the correct writing system for the target language.
12. Keep the meaning of every message consistent with the English source.

SOURCE JSON:

${JSON.stringify(source)}
`;
}

// Translate one language
async function translateLanguage(ai, source, code, language) {
    const outputPath = path.join(
        localesDir,
        `${code}.json`
    );

    console.log(`\nTranslating ${language} (${code})...`);

    // Skip already completed translations
    if (isTranslationComplete(source, outputPath)) {
        console.log(
            `Already translated: ${language}. Skipping.`
        );

        return "skipped";
    }

    const prompt = createPrompt(source, language);

    const response = await generateWithRetry(
        ai,
        language,
        prompt
    );

    if (!response.text) {
        throw new Error(`Empty response for ${language}`);
    }

    let translated;

    try {
        translated = JSON.parse(response.text);
    } catch {
        throw new Error(
            `Gemini returned invalid JSON for ${language}`
        );
    }

    // Validate translated JSON
    if (!validateStructure(source, translated)) {
        throw new Error(
            `JSON structure validation failed for ${language}`
        );
    }

    if (!validatePlaceholders(source, translated)) {
        throw new Error(
            `Placeholder validation failed for ${language}`
        );
    }

    // Save only after successful validation
    fs.mkdirSync(localesDir, { recursive: true });

    fs.writeFileSync(
        outputPath,
        JSON.stringify(translated, null, 2) + "\n",
        "utf8"
    );

    console.log(
        `Successfully generated ${code}.json`
    );

    return "success";
}

// Main execution
async function main() {
    try {
        // Check API key
        if (!process.env.GEMINI_API_KEY) {
            throw new Error(
                "GEMINI_API_KEY is missing from your .env file"
            );
        }

        // Initialize Gemini
        const { GoogleGenAI } = await import("@google/genai");

        const ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY,
        });

        // Load English source
        const sourcePath = path.join(
            localesDir,
            "en.json"
        );

        if (!fs.existsSync(sourcePath)) {
            throw new Error(
                "English source file en.json does not exist"
            );
        }

        const source = JSON.parse(
            fs.readFileSync(sourcePath, "utf8")
        );

        // Create locale directory if necessary
        fs.mkdirSync(localesDir, { recursive: true });

        let successful = 0;
        let skipped = 0;
        let failed = 0;

        const total = Object.keys(languages).length;

        console.log("\n======================================");
        console.log("       CHAT-ING TRANSLATION TOOL");
        console.log("======================================");
        console.log(`Total languages: ${total}`);
        console.log("Source language: English");
        console.log("Model: Gemini 3.5 Flash Lite");
        console.log(`Maximum retries: ${MAX_RETRIES}`);
        console.log("======================================");

        // Process languages sequentially
        for (const [code, language] of Object.entries(languages)) {
            try {
                const result = await translateLanguage(
                    ai,
                    source,
                    code,
                    language
                );

                if (result === "skipped") {
                    skipped++;
                } else {
                    successful++;
                }

            } catch (error) {
                failed++;

                console.error(
                    `Failed: ${language} (${code})`,
                    error.message
                );
            }

            // Small pause between language requests
            await delay(LANGUAGE_DELAY);
        }

        // Final summary
        console.log("\n======================================");
        console.log("        TRANSLATION SUMMARY");
        console.log("======================================");
        console.log(`Successful: ${successful}`);
        console.log(`Skipped:    ${skipped}`);
        console.log(`Failed:     ${failed}`);
        console.log(`Total:      ${total}`);
        console.log("======================================");

        if (failed > 0) {
            console.log(
                "\nSome translations failed. Run the script again later."
            );
        } else {
            console.log(
                "\nAll translations are completed!"
            );
        }

    } catch (error) {
        console.error(
            "\nTranslation error:",
            error.message
        );

        process.exitCode = 1;
    }
}

main();
