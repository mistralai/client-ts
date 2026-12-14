import { Mistral } from "@mistralai/mistralai";

const apiKey = process.env["MISTRAL_API_KEY"];
if (!apiKey) {
  throw new Error("missing MISTRAL_API_KEY environment variable");
}

const client = new Mistral({ apiKey: apiKey });

// Create a new file: one Batch API request per line, a custom_id and the request body.
const createdFile = await client.files.upload({
  file: {
    fileName: "batch_file.jsonl",
    content: new TextEncoder().encode(
      '{"custom_id": "0", "body": {"messages": [{"role": "user", "content": "What is the best French cheese?"}]}}\n',
    ),
  },
  purpose: "batch",
});

console.log(createdFile);

// List files
const files = await client.files.list();
console.log(files);

// Retrieve a file
const retrievedFile = await client.files.retrieve({ fileId: createdFile.id });
console.log(retrievedFile);

// Delete a file
const deletedFile = await client.files.delete({ fileId: createdFile.id });
console.log(deletedFile);
