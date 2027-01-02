# Pipeline Control Tower walkthrough

Draft for a 55–60 second AI-narrated walkthrough. The narration and captions are ready for production. This project currently has no rendered video or generated narration asset.

## Narration

A pipeline can fail quietly. The dashboard may still open, while the data behind it has stopped moving.

In one production incident, a user noticed that a notebook had not refreshed. The pipeline had been inactive for more than two weeks, and no alert had reached the data engineer.

Pipeline Control Tower was built to catch that gap. A scheduled Fabric notebook collects pipeline run history and monitoring details, then stores them in a lakehouse.

A Direct Lake report brings pipeline health, failures, schedule risk, downstream impact, and recovery context into one view. It monitors more than twenty production pipelines, with new pipelines configured through a simple CSV row.

Email notifications are sent when something is off or a run fails. Routine successful runs stay quiet, so the data engineer can focus on exceptions and respond before stale data surprises a user.

## Scene plan

| Time | Visual direction | Narration beat |
| --- | --- | --- |
| 00:00–00:09 | Dashboard tile appears current, then a subtle stale-data indicator surfaces. | A pipeline can fail quietly. |
| 00:09–00:20 | Timeline shows a missed refresh over two weeks, with no customer or system names. | The production incident and missed alert. |
| 00:20–00:34 | Animated generic flow: Fabric APIs → scheduled notebook → lakehouse. | The monitoring collector. |
| 00:34–00:47 | Five report panels resolve into a single control view; “20+ pipelines” appears. | Reporting context and scale. |
| 00:47–00:59 | Failure alert card appears; successful run card fades without notification. | Exception-only email and response. |

## Production notes

- Use abstract diagrams and synthetic values only. Do not show employer names, real pipeline names, tenant data, or internal screenshots.
- Keep captions on screen and include the WebVTT track in the final MP4 embed.
- Preferred implementation: render the scene plan in Remotion, then attach an AI-generated voice track and export H.264 MP4.
- A media renderer and audio-generation integration are not available in the current local environment, so no video file is referenced by the website yet.
