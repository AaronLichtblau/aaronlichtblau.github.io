/*
  Edit this file to add your own sections and work.
  Each work item has: id, title, date, type, summary, readingTime, body.
  The body is HTML. Keep it to trusted content you write yourself.
*/
window.SITE_CONTENT = [
  {
    id: "writing",
    label: "Writing",
    heading: "Writing",
    description: "Essays, notes, and longer-form pieces on science, technology, and the questions that connect them.",
    works: [
      {
        id: "post-training-frontier",
        title: "On the Post-Training Frontier",
        date: "December 2026",
        type: "Essay",
        summary: "Notes on what comes next for language models.",
        readingTime: "8 min read",
        body: `
          <p>As language models continue to scale, the frontier is shifting from pre-training toward the processes that shape how models behave. This is a place to collect observations, questions, and working ideas about that shift.</p>
          <p>The most interesting questions are not only about capability. They are also about how capability is elicited, measured, directed, and made reliable in practice.</p>
          <h2>Where the questions begin</h2>
          <p>Post-training brings together several disciplines: supervised fine-tuning, preference learning, reinforcement learning, evaluation, and the study of model behavior. Their boundaries are porous, and progress often comes from understanding how they interact.</p>
          <p><em>Replace this sample text with your own writing.</em></p>`
      },
      {
        id: "notes-attention",
        title: "Notes on Attention",
        date: "November 2026",
        type: "Reflection",
        summary: "A few thoughts on sustained attention and the work of learning.",
        readingTime: "4 min read",
        body: `<p>Attention is both a limited resource and a practice. These notes are a place to think through how it is spent, protected, and directed.</p><p><em>Replace this sample text with your own writing.</em></p>`
      },
      {
        id: "discipline-attention",
        title: "The Discipline of Attention",
        date: "October 2026",
        type: "Essay",
        summary: "On focus, curiosity, and making room for deep work.",
        readingTime: "6 min read",
        body: `<p>Curiosity creates openings; discipline gives them somewhere to lead. This essay explores the relationship between the two.</p><p><em>Replace this sample text with your own writing.</em></p>`
      }
    ]
  },
  {
    id: "research",
    label: "Medical Research",
    heading: "Medical Research",
    description: "Research papers and projects, with supporting figures, methods, tables, and supplementary material.",
    works: [
      {
        id: "biomarker-dynamics",
        title: "A Prospective Study of Biomarker Dynamics in Early Disease",
        date: "March 2026",
        type: "Research paper",
        summary: "A study of longitudinal biomarker patterns and their potential clinical significance.",
        readingTime: "14 min read",
        body: `
          <p><strong>Abstract.</strong> This is placeholder copy for a research-paper entry. Replace it with the study's actual abstract, authors, methods, results, and conclusions.</p>
          <h2>Introduction</h2>
          <p>Provide the clinical context, relevant literature, and the specific research question addressed by this work.</p>
          <h2>Methods</h2>
          <p>Describe the study design, participants, measurements, statistical methods, and any relevant approvals.</p>
          <h2>Results</h2>
          <p>Summarize the primary findings. The table below demonstrates the article's built-in table styling.</p>
          <table>
            <thead><tr><th>Measure</th><th>Group A</th><th>Group B</th><th>p-value</th></tr></thead>
            <tbody>
              <tr><td>Example measure</td><td>0.82</td><td>0.67</td><td>0.03</td></tr>
              <tr><td>Example measure 2</td><td>12.4</td><td>11.8</td><td>0.21</td></tr>
            </tbody>
          </table>
          <p class="figure-note">Table 1. Illustrative placeholder values only; replace before publication.</p>
          <h2>Discussion</h2>
          <p>Discuss the interpretation, limitations, and implications of the findings.</p>`
      },
      {
        id: "multimodal-diagnosis",
        title: "Improving Diagnostic Accuracy with Multimodal Data",
        date: "January 2026",
        type: "Research project",
        summary: "Combining complementary data sources to support clinical assessment.",
        readingTime: "Project overview",
        body: `<p>Project overview, motivation, methods, and current status. Replace this with the actual project description and link to relevant materials.</p>`
      },
      {
        id: "long-term-outcomes",
        title: "Long-Term Outcomes in Neurodegenerative Disease",
        date: "November 2025",
        type: "Research paper",
        summary: "A longer-term view of outcomes and disease progression.",
        readingTime: "12 min read",
        body: `<p>Replace this sample text with the paper abstract and a concise overview. Link to the full paper or supplementary material where appropriate.</p>`
      }
    ]
  },
  {
    id: "post-training",
    label: "Post-Training",
    heading: "Post-Training",
    description: "An evolving notebook on model behavior, alignment, reinforcement learning, evaluations, and the practice of building capable systems.",
    works: [
      {
        id: "rlhf-alignment",
        title: "RLHF and Alignment: A Working Map",
        date: "In progress",
        type: "Learning notes",
        summary: "A structured set of notes on preference optimization and alignment.",
        readingTime: "Living document",
        body: `<p>A working map of concepts, papers, experiments, and open questions. Use this space to document what you are learning and how your understanding changes over time.</p><h2>Topics</h2><ul><li>Preference data and reward modeling</li><li>Policy optimization</li><li>Evaluation and reward hacking</li><li>Generalization and robustness</li></ul>`
      },
      {
        id: "evaluation-notes",
        title: "Evaluating Model Behavior",
        date: "In progress",
        type: "Research notes",
        summary: "Ideas for measuring capabilities, reliability, and failure modes.",
        readingTime: "Living document",
        body: `<p>Notes on evaluation design, benchmark limitations, behavioral testing, and the gap between measured performance and real-world usefulness.</p>`
      },
      {
        id: "papers-reading",
        title: "Papers & Reading Notes",
        date: "Updated periodically",
        type: "Reading list",
        summary: "A curated record of papers and the ideas worth returning to.",
        readingTime: "Collection",
        body: `<p>Add papers here with short summaries, key findings, questions, and links to the original work.</p>`
      }
    ]
  },
  {
    id: "personal",
    label: "Personal",
    heading: "Personal",
    description: "A small collection of interests and practices beyond the work itself.",
    works: [
      {
        id: "listening",
        title: "Records & Listening",
        date: "Ongoing",
        type: "Collection",
        summary: "Albums, notes, and things worth listening to closely.",
        readingTime: "Collection",
        body: `<p>A personal listening log. Add records, short notes, and recommendations.</p>`
      },
      {
        id: "tea",
        title: "Tea",
        date: "Ongoing",
        type: "Notes",
        summary: "A record of teas, preparation, and small rituals.",
        readingTime: "Collection",
        body: `<p>Tea notes, tasting observations, and discoveries.</p>`
      },
      {
        id: "practice",
        title: "Practice",
        date: "Ongoing",
        type: "Notes",
        summary: "Reflections on yoga, attention, and consistency.",
        readingTime: "Collection",
        body: `<p>A quiet log of practice and observations.</p>`
      }
    ]
  },
  {
    id: "about",
    label: "About",
    heading: "About",
    description: "A little context about the person behind this collection.",
    works: [
      {
        id: "about-me",
        title: "About this site",
        date: "Updated periodically",
        type: "Introduction",
        summary: "Why this archive exists and what you'll find here.",
        readingTime: "2 min read",
        body: `<p>This site is a home for writing, research, and ongoing learning. It brings together formal work and less finished thoughts in one place.</p><p>Replace this with a short biography and any contact details or professional links you would like to share.</p>`
      }
    ]
  }
];
