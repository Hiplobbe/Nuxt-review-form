import { writeFile, readFile } from 'fs/promises';
import { join } from 'path';
import * as fs from "node:fs";

export default defineEventHandler(async (event) => {
    const body = await readBody(event);
    const { content, selectedEmoji, isPublic, contactMe } = body;

    try {
        // Create a review object
        const review = {
            content,
            selectedEmoji,
            isPublic,
            contactMe,
            timestamp: new Date().toISOString(),
        };

        // Define the file path
        const filePath = join(process.cwd(), 'data', 'reviews.json');

        // Read existing reviews or create a new array
        let reviews = [];

        if (!fs.existsSync(join(process.cwd(), 'data'))) {
            fs.mkdirSync(join(process.cwd(), 'data'));
        }

        try{
            const fileData = await readFile(filePath, 'utf-8');
            reviews = JSON.parse(fileData);
        }
        catch (error) {
            //File not found
        }

        // Add the new review
        reviews.push(review);

        // Write the updated reviews back to the file
        await writeFile(filePath, JSON.stringify(reviews, null, 2), 'utf-8');

        return {success: true, filePath: filePath};
    }
    catch (error) {
        console.error('Error submitting review:', error);
        return {success: false};
    }
});
