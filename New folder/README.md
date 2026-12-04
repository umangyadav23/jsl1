# JSL Grade Finder

Extract this ZIP and open `outputs/JSL_Grade_Finder.html` in your browser. The app works offline without installing dependencies or running a server. The JSON dataset is available in `outputs/grade-data.json`.

The `inputs` folder contains the four supplied brochures and the original HTML reference. The `work` folder contains the frontend template, ranking model, UI code, and data extraction and build scripts.

Open `outputs/JSL_Technical_Advisor.html` for the offline advisor. The engineering form and Grade chat use one screening model for the same 63 grade records from the 200, 300, 400, and Duplex brochures. When chat interprets a selection request, it fills the form and updates the recommendation, comparison, and trade-offs. Named-grade questions return brochure information in chat.

Choose an application and, when known, a component. The component options narrow the shortlist to grades with documented uses for that part and display a prompt for the applicable service and fabrication inputs. Add numeric engineering limits where available. Current supplier pricing requires a separate quote.

The grade chat uses local rules to interpret common application, environment, fabrication, and property questions and rank brochure candidates. Each reply is based on the current question.

## Optional Gemini or Groq mode

Run the advisor with Node.js 22 or newer. Add either or both API keys to the `.env` file in the project folder, then run `node work/serve_advisor.mjs` and open `http://127.0.0.1:8000`. Restart the server after editing the file. Variables already set in the server process environment take precedence.

| Provider | Key environment variable | Optional model override |
| --- | --- | --- |
| Gemini | `GEMINI_API_KEY` | `GEMINI_MODEL` |
| Groq | `GROQ_API_KEY` | `GROQ_MODEL` |

With both keys set, the default order is Gemini, then Groq, then offline screening. Set `ADVISOR_AI_PROVIDER=groq` to try Groq first. For chat, the provider extracts service requirements. For form recommendations, it synthesizes a short explanation from the verified engineering points. The server checks numeric claims and validates the explanation against the supplied points before showing it. If validation or a provider request fails, the advisor falls back to its verified local explanation. The advisor screens only the 63 embedded brochure records.

## Rebuild from source

Open a terminal in the extracted package folder with Python available. Run these commands in order.

```sh
python -m pip install -r requirements.txt
python work/inspect_sources.py
python work/build_data.py
python work/build_app.py
```

Run the last command alone after changing either frontend or model. It embeds each site's dataset and scripts in its standalone HTML.
