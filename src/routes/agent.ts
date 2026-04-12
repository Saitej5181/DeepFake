import { Elysia, t } from "elysia";

interface AgentRequest {
  user_input: string;
  context?: any;
}

// Supervity AI Configuration
const SUPERVITY_URL = "https://auto-workflow-api.supervity.ai/api/v1/workflow-runs/execute/stream";
const SUPERVITY_TOKEN = process.env.SUPERVITY_TOKEN || "";
const WORKFLOW_ID = process.env.SUPERVITY_WORKFLOW_ID || "019d8044-3169-7000-9398-bb49cfac68b3";

// Call Supervity AI Workflow
async function callSupervityAI(userInput: string, context?: any): Promise<string> {
  try {
    // Prepare the input with context
    const inputMessage = context 
      ? `User Query: ${userInput}\n\nDocument Analysis Context:\n- Trust Score: ${context.trustScore}%\n- Risk Level: ${context.trustScore < 50 ? "High" : context.trustScore < 80 ? "Medium" : "Low"}\n- Pixel Tampering: ${context.pixelTamper?.score || 0}%\n- DeepFake Detection: ${context.deepfakeFace?.score || 0}%\n- Metadata Integrity: ${context.metadataFlags?.score || 0}%`
      : userInput;

    // Create FormData
    const formData = new FormData();
    formData.append("workflowId", WORKFLOW_ID);
    formData.append("input", inputMessage);

    // Call Supervity API
    const response = await fetch(SUPERVITY_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${SUPERVITY_TOKEN}`,
        "x-source": "v1"
      },
      body: formData
    });

    if (!response.ok) {
      throw new Error(`Supervity API error: ${response.status} ${response.statusText}`);
    }

    // Handle streaming response
    const data = await response.text();
    
    // Try to parse as JSON, otherwise return raw text
    try {
      const jsonData = JSON.parse(data);
      return jsonData.output || jsonData.result || jsonData.response || JSON.stringify(jsonData);
    } catch {
      return data;
    }
  } catch (error) {
    console.error("Supervity AI error:", error);
    throw error;
  }
}

// Fallback response generator (used if Supervity fails)
function generateFallbackResponse(userInput: string, context: any): string {
  if (!context) {
    return `I'm your AI assistant for document verification. I can help you understand analysis results, identify risks, and recommend next steps. Please upload a document to get started.`;
  }

  const trustScore = context.trustScore || 0;
  const riskLevel = trustScore < 50 ? "High" : trustScore < 80 ? "Medium" : "Low";
  const input = userInput.toLowerCase();

  if (input.includes("explain") || input.includes("result")) {
    return `Your document has a trust score of ${trustScore}%, indicating ${riskLevel.toLowerCase()} risk. 

Key findings:
- Pixel Tampering: ${context.pixelTamper?.score || 0}%
- DeepFake Detection: ${context.deepfakeFace?.score || 0}%
- Metadata Integrity: ${context.metadataFlags?.score || 0}%

${riskLevel === "High" 
  ? "⚠️ Multiple indicators suggest potential forgery. Manual review is strongly recommended." 
  : riskLevel === "Medium"
  ? "⚠️ Some inconsistencies detected. Review the highlighted regions carefully."
  : "✅ No significant tampering detected. Document appears authentic."}`;
  }

  if (input.includes("risk")) {
    const risks = [];
    if ((context.pixelTamper?.score || 100) < 70) risks.push("Pixel-level tampering detected");
    if ((context.deepfakeFace?.score || 100) < 70) risks.push("Potential face manipulation");
    if ((context.metadataFlags?.score || 100) < 70) risks.push("Metadata inconsistencies");
    
    if (risks.length === 0) {
      return "✅ No significant risks detected. The document appears authentic based on our analysis.";
    }
    
    return `⚠️ Main risks identified:\n\n${risks.map((r, i) => `${i + 1}. ${r}`).join('\n')}\n\nRecommendation: ${riskLevel === "High" ? "Reject document and request original" : "Manual verification recommended"}`;
  }

  return `Trust Score: ${trustScore}% (${riskLevel} Risk). Ask me to "explain the results" or "show risks" for more details.`;
}

// Agent Logic with Supervity Integration
async function processAgentRequest(req: AgentRequest) {
  const userInput = req.user_input;
  const context = req.context;

  try {
    // Call Supervity AI
    const aiResponse = await callSupervityAI(userInput, context);
    
    return {
      response: aiResponse,
      type: context ? "analysis" : "chat",
      data: context,
      source: "supervity"
    };
  } catch (error) {
    console.error("Supervity AI failed, using fallback:", error);
    
    // Use fallback response if Supervity fails
    const fallbackResponse = generateFallbackResponse(userInput, context);
    
    return {
      response: fallbackResponse,
      type: context ? "analysis" : "chat",
      data: context,
      source: "fallback"
    };
  }
}

export const agentRoute = new Elysia()
  .post("/agent", async ({ body }) => {
    try {
      const result = await processAgentRequest(body as AgentRequest);
      return result;
    } catch (error) {
      console.error("Agent error:", error);
      return {
        response: "I encountered an error. Please try again or rephrase your question.",
        type: "error"
      };
    }
  }, {
    body: t.Object({
      user_input: t.String(),
      context: t.Optional(t.Any())
    })
  });
