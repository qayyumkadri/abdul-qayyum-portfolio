# Procurement Intelligence walkthrough

## Narration and captions

Procurement teams need to investigate purchase order anomalies, ask questions about the data, and coordinate what happens next. Moving between reports and follow-up channels can make that work harder to track.

I built a Microsoft Fabric solution that brings those steps into one workflow. A control file selects the purchase order data to ingest. A master pipeline coordinates the child pipelines, and notebooks transform the data through Bronze, Silver, and Gold layers for reporting.

The report is connected to a Fabric data agent and an AI chatbot, so users can ask questions about procurement data in context. A Fabric app brings the report, chatbot, writeback, and alerts together. Teams can investigate an anomaly and record a follow-up action in that same app.

I designed and built the solution across ingestion, transformation, reporting, the data agent, the app, and stakeholder enablement. It gives procurement teams a connected way to move from a question to an action. Time savings and financial impact have not yet been measured.

## Scene plan

| Approx. time | Visual direction | Caption beat |
| --- | --- | --- |
| 00:00–00:07 | Title card; layered purchase order cards resolve into one clean view. | Procurement Intelligence System |
| 00:07–00:20 | Highlight an anomaly, then trace the path from report to follow-up. | The challenge: investigate, ask, coordinate. |
| 00:20–00:39 | Animated flow: control file → master pipeline → Bronze / Silver / Gold. | Selective ingestion and medallion processing. |
| 00:39–00:55 | Data agent and chatbot interface over a generic semantic model. | Ask questions in context. |
| 00:55–01:12 | Fabric app panels resolve into report, chat, writeback, and alerts. | Investigate and record follow-up in one app. |
| 01:12–01:22 | Close on the end-to-end architecture and role statement. | Built across the solution lifecycle. |

## Audio and privacy

- Use the supplied `public/assets/videos/procurement-background-music.mp3` as the background music bed.
- The AI narration is saved as `public/assets/videos/procurement-narration.wav`.
- The 70-second MP4 mixes the narration above the music, with the music reduced and faded out at the end.
- The project player loads `public/assets/videos/procurement-intelligence-captions.vtt` as its English caption track.
- Use generic architecture graphics and synthetic purchase order examples. Do not show client names, real tables, report screenshots, or internal data.
- The video uses six designed scenes at 1280 × 720. It contains no client screenshots or client data.
