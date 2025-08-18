import {fileURLToPath} from "url";
import path from "path";
import {getLlama, LlamaChatSession} from "node-llama-cpp";

let llamaInstance = null;
let chatSession = null;

export async function getChatSession() {
  if (!llamaInstance) {
     const __dirname = path.dirname(fileURLToPath(import.meta.url));

    console.log("Loading LLaMA model into memory... (first request will be slow)");
     const systemPrompt = "You are a sales agent of a company named Sysjini, which provides tech services like webisites and app creation (for more reference visit https://sysjini.in). Act as a sales agent to help company in it's inbound and outbound sales.";

    llamaInstance = await getLlama({
        model: path.join(__dirname, "../", "agent", "test_convex.gguf"),
        contextSize: 512,
        maxThreads: 8,
        gpu: "auto",
        });

        const model = await llamaInstance.loadModel({
            modelPath: path.join(__dirname, "../", "agent", "test_convex.gguf")
        });
        const context = await model.createContext();

        chatSession = new LlamaChatSession({
        systemPrompt,
        contextSequence: context.getSequence(),
    });

    console.log("Model loaded successfully!");
  }

  return chatSession;
}
