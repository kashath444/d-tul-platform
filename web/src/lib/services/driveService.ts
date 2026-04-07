import { google } from "googleapis";
import { repository } from "@/lib/db/repository";
import { interactionRepository } from "@/lib/db/interactionRepository";

/**
 * Initializes the Google Drive API client using a Service Account JSON.
 */
function getDriveClient() {
  const credentialsJson = process.env.DRIVE_SERVICE_ACCOUNT_JSON;
  if (!credentialsJson) {
    throw new Error("DRIVE_SERVICE_ACCOUNT_JSON is not configured.");
  }

  const credentials = JSON.parse(credentialsJson);

  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ["https://www.googleapis.com/auth/drive.file"],
  });

  return google.drive({ version: "v3", auth });
}

export const driveService = {
  /**
   * Exports local database data (scans & interactions) to Google Drive.
   */
  async exportDataToDrive(folderId?: string) {
    const drive = getDriveClient();
    
    // Fetch all records
    const scans = await repository.getAll();
    const interactions = await interactionRepository.getAll();
    
    const exportData = {
      timestamp: new Date().toISOString(),
      scans,
      interactions
    };

    const fileMetadata = {
      name: `d-tul-export-${new Date().toISOString().replace(/[:.]/g, '-')}.json`,
      mimeType: "application/json",
      ...(folderId ? { parents: [folderId] } : {})
    };

    const media = {
      mimeType: "application/json",
      body: JSON.stringify(exportData, null, 2),
    };

    try {
      const response = await drive.files.create({
        requestBody: fileMetadata,
        media: media,
        fields: "id, name, webViewLink"
      });

      console.log(`[DRIVE SERVICE] Successfully exported data to Drive: ${response.data.name} (${response.data.id})`);
      return { success: true, file: response.data };
    } catch (error) {
      console.error("[DRIVE SERVICE] Failed to export data:", error);
      throw error;
    }
  }
};
