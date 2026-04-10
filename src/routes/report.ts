import { Elysia } from "elysia";
import { getResult, saveResult } from "../db/database";
import { generateReport } from "../services/reporter";
import fs from "fs";

export const reportRoute = new Elysia()
  .get("/report/:id", async ({ params, set }: any) => {
    const { id } = params;
    const dbEntry = getResult(id);
    
    if (!dbEntry) {
      set.status = 404;
      return { error: "Analysis not found" };
    }

    const result = dbEntry.result;
    
    let reportPath = result.reportPath;
    if (!reportPath || !fs.existsSync(reportPath)) {
      reportPath = await generateReport(result);
      
      // Update result with reportPath
      result.reportPath = reportPath;
      saveResult(id, dbEntry.filename, dbEntry.trust_score, dbEntry.verdict, result);
    }

    const file = Bun.file(reportPath);
    set.headers["Content-Disposition"] = `attachment; filename=Forensic_Report_${id}.pdf`;
    return file;
  });
