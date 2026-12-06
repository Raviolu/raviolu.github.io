/* ==========================================================================
   YOUR SITE'S WORDS LIVE HERE. Change the text between the quotes, save, done.

   Rules that keep it from breaking:
   - Keep the double quotes " " around text. Don't type a " inside the text (use ’ or ' instead).
   - Keep the commas at the end of lines, and the { } [ ] brackets.
   - Anything in [square brackets] inside the text is a placeholder. Replace it.
   - Code samples sit between `backticks` instead of quotes.
   ========================================================================== */

window.SITE = {

  /* ---- Cover ---- */
  masthead: "NOTEBOOK",
  issueNumber: "01",
  issueSeason: "Winter 2026-27",
  coverLine: "我喜欢斯里兰卡椰奶饭。",            // small line in the white label on the cover
  coverHeadline: "from sequencing runs to loss curves",
  coverInside: "Inside: Lake Mendota · an ANI-1 replica · other stuff",
  photo: { src: "img/photo.jpg", alt: "JJ laughing at the camera in a black shirt with white earbuds" },

  /* ---- Editor's note (top right) ---- */
  name: "JJ",
  greeting: "Hi, I'm Jehan",
  intro: "I'm a data science junior at UC Berkeley who likes turning messy biological and molecular data into pipelines and models I can explain. Last year I worked on metagenomics at Lawrence Berkeley National Lab. These days I'm mostly training neural nets and reading other people's code.",
  seeking: "Looking for summer 2027 data science internships",
  links: [
    { label: "github.com/Raviolu", href: "https://github.com/Raviolu" },
    { label: "Coming Soon" },                // add  href: "https://..."  to make it a link
    { label: "Coming Soon" }                          // upload resume.pdf next to index.html, then add  href: "resume.pdf"
  ],
  email: "jehan_jacobs@berkeley.edu",

  /* ---- On my desk right now ---- */
  nowUpdated: "December 2026",
  now: [
    { kicker: "Teaching", title: "Ethics Lead Reader, DATA C104",
      text: "Giving feedback on work from 700+ students in Human Contexts and Ethics of Data, auditing junior readers and holding weekly office hours." },
    { kicker: "Learning", title: "Tableau data pipelines",
      text: "Working out how data gets prepared and refreshed before it reaches a dashboard." },
    { kicker: "Reading", title: "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning", href: "https://arxiv.org/abs/2501.12948",
      text: "The paper that introduced R1-Zero, a reasoning model trained with reinforcement learning alone, with no supervised fine-tuning first." },
    { kicker: "Building", title: "Computer vision project",
      text: "Working on a computer vision project right now. Details here once there's something to show." }
  ],

  /* ---- Off the clock ---- */
  fun: [
    { kicker: "Playing", title: "Deadlock",
      text: "Shameless Billy player. Currently stuck in Acolyte" },
    /*{ kicker: "Also playing", title: "[Another game]",
      text: "[One line: what it is and why it's in the rotation.]" },*/
    { kicker: "Learning", title: "Mandarin",
      text: "Took a class on a whim, been having a great time. My roommate says my pronunciation needs a lot of work, though." },
    { kicker: "Away from the screen", title: "Weight Lifting",
      text: "Been trying to get back into the gym. Starting back has been hard but still overall rewarding." }
  ],

  /* ---- Features (projects). Newest first. The "No." numbers are filled in for you. ---- */
  areas: { ml: "Machine learning", bio: "Biology" },     // names of the filter buttons
  draftNotice: "Write-ups and numbers come from my notebooks. Anything in [brackets] still needs filling in.",   // set to "" to hide this box

  projects: [
    {
      area: "ml",
      title: "Predicting Medical Claim Denials",
      when: "Fall 2026 · DATA 144 class project",
      summary: "A classifier that predicts which medical insurance claims get denied, built on a public synthetic dataset of 120,000 claims. I engineered features from billing codes, compared five kinds of model as they trained, and tested the best one.",
      tags: ["Python", "Pandas", "scikit-learn", "LightGBM", "CatBoost"],
      question: "From what is on a claim before it is decided, can we predict whether the insurer will deny it?",
      approach: "Dropped every column that reveals the decision (the outcome, the denial reason and category). Built eight groups of features: prior-authorization status (not required, obtained, or required but missing), diagnosis chapter and category from ICD-10 codes, how many body systems the secondary diagnoses touch, procedure-code prefix, modifier flags, interactions between payer, specialty, procedure and diagnosis, parts of the submission date, and the log of the claim amount. Split the data 80/20 with stratification, then split the training part again into training and validation. Trained a random forest, logistic regression, a neural network (MLP), LightGBM and CatBoost, tracking loss, accuracy and ROC-AUC over 100 rounds of training, and picked the best model by validation accuracy.",
      result: "About 28% of claims in the data are denied, so always guessing 'approved' scores 72%. LightGBM had the best validation accuracy and scored 91.2% on the held-out test set, with a ROC-AUC of 0.98. The other models were close, and the neural network got slightly worse the longer it trained. Because the data is synthetic, the scores test the method and say little about real insurers.",
      link: { label: "View the repo on GitHub", href: "https://github.com/Raviolu/data144-project" },
      barLeft: "Compiled.ipynb", barRight: "on GitHub",
      cells: [
        { t: "md", title: "A blank field is not an unknown", text: "A blank prior-authorization field means the claim needed none. So it becomes three states: not required, obtained, or required but missing. Missing is the one that tends to get denied." },
        { t: "code", src: `def primary_auth_features(a):
  a = a.copy()
  required_bool = convert_bool(a["prior_auth_required"])
  obtained_bool = convert_bool(a["prior_auth_obtained"])
  a["prior_auth_required"] = required_bool.fillna(0)
  a["auth_status"] = "not_required"
  a.loc[(required_bool == 1) & (obtained_bool == 1), "auth_status"] = "obtained"
  a.loc[(required_bool == 1) & (obtained_bool != 1), "auth_status"] = "missing_auth"
  return a.drop(columns = ["prior_auth_obtained"])` },
        { t: "md", title: "Five models, watched as they train", text: "Each model reports loss, accuracy and ROC-AUC after every round: a tree added, a few more iterations, or one gradient step. That puts them on the same axes. Accuracy on the validation set after 100 rounds:" },
        { t: "table", head: ["model", "validation accuracy"], rows: [["LightGBM", "91.1%"], ["Random forest", "91.0%"], ["Logistic regression", "91.0%"], ["CatBoost", "90.7%"], ["Neural network (MLP)", "89.9%"]] },
        { t: "md", title: "Held-out test set", text: "LightGBM only, run once on the 20% of claims it never saw." },
        { t: "table", head: ["measure", "value"], rows: [["test accuracy", "91.2%"], ["ROC-AUC", "0.98"], ["always guess 'approved'", "72%"]] },
        { t: "fig", src: "img/data144_roc.png", alt: "ROC curves for all five models, nearly on top of each other, with LightGBM, CatBoost, random forest and logistic regression at an AUC of 0.98 and the neural network at 0.97", cap: "ROC curves on the test set. Four models reach an AUC of 0.98 and the neural network 0.97, so the curves almost overlap." }
      ]
    },
    {
      area: "ml",
      title: "LLM Arena Dataset Analysis",
      when: "September 2026 · class project",
      summary: "A class project that turns crowd-sourced head-to-head votes between chatbots into a leaderboard, then asks how much prompt mix and answer style bend it. I analyzed the data. I did not build the arena.",
      tags: ["Python", "Pandas", "scikit-learn", "Plotly"],
      question: "Can public preference votes become a trustworthy LLM leaderboard, and how much do the prompts people ask and the style of the answers change the ranking?",
      approach: "Took the 20 most-battled models in the public Arena human-preference dataset and dropped ties, leaving about 25,500 decisive battles. Compared average win rate with Bradley-Terry strengths fit by logistic regression, measured uncertainty with 200 bootstrap resamples, and checked what happens when the ten most repeated prompts are removed. Clustered 8,000 prompts with TF-IDF, a 20-component Truncated SVD and a five-component Gaussian mixture. Then added response length, headers and bold text, plus a feature of my own, to the regression.",
      result: "chatgpt-4o-latest ranks first. Bradley-Terry predicts new battles about as well as raw win rates (60.4% accuracy) with slightly lower log loss. Response length is by far the strongest style signal, and controlling for style moves claude-3-opus from 11th to 7th and gpt-4o-mini from 3rd to 6th. My own positivity feature shows no clear effect: its confidence interval includes zero.",
      note: "Full notebook available on request",
      barLeft: "chatbot_arena.ipynb", barRight: "results from the notebook",
      cells: [
        { t: "md", title: "From votes to strengths", text: "Each decisive battle becomes two rows: +1 for the model on side A, −1 for side B. A regularized logistic regression learns one strength per model, so the chance that A beats B depends only on the difference in their strengths." },
        { t: "table", head: ["model", "strength"], rows: [["chatgpt-4o-latest", "0.76"], ["gemini-1.5-pro-exp-0801", "0.57"], ["gpt-4o-2024-05-13", "0.42"], ["gpt-4o-mini-2024-07-18", "0.40"], ["gpt-4o-2024-08-06", "0.33"], ["llama-3.1-405b-instruct", "0.31"]], cap: "Top 6 of 20 models." },
        { t: "md", title: "Does it predict battles it has not seen?", text: "80/20 split, strengths fit on the 80% only." },
        { t: "table", head: ["method", "accuracy", "log loss"], rows: [["Bradley-Terry", "0.604", "0.656"], ["pairwise win-rate baseline", "0.604", "0.660"]] },
        { t: "md", title: "Does answer style bend the ranking?", text: "Normalized A-vs-B style differences added as extra features." },
        { t: "table", head: ["feature", "coefficient"], rows: [["response length", "1.59"], ["header count", "0.10"], ["bold count", "−0.05"], ["positivity (my own)", "0.03 (95% CI −0.02 to 0.09)"]] },
        { t: "fig", src: "img/arena_ranks.png", alt: "Dot plot of the ten largest rank changes after controlling for response style", cap: "Largest rank changes after controlling for style. Baseline in black, style-controlled in red." }
      ]
    },
    {
      area: "ml",
      title: "Neural Network Potential (ANI-1 replica)",
      when: "April 2026 · final project",
      summary: "A deep learning potential that predicts a molecule’s total energy from 3D atomic coordinates.",
      tags: ["Python", "PyTorch", "TorchANI", "NumPy", "SciPy"],
      question: "Can a neural network learn molecular energies from atomic geometry well enough to stand in for expensive quantum chemistry?",
      approach: "Replicated the ANI-1 approach in PyTorch with TorchANI. Each atom’s 384-dimensional Atomic Environment Vector goes to a network for its element (H, C, N or O), and the atomic energies add up to the molecule’s energy. I redesigned the element network with batch normalization, LeakyReLU and 20% dropout, wrote a trainer with early stopping, and wrote a genetic-algorithm tuner for learning rate, L2 weight decay and batch size. The search was too slow for the compute I had, so the final runs use fixed values from earlier experiments.",
      result: "Mean absolute error of 1.43 and 1.76 kcal/mol across two cross-validation folds, about 16 minutes of GPU training per fold.",
      link: { label: "View the repo on GitHub", href: "https://github.com/Raviolu/torchani-project" },
      barLeft: "final_project.ipynb", barRight: "on GitHub",
      cells: [
        { t: "md", title: "One small network per element", text: "Deeper than the reference network, with normalization and dropout to keep the extra capacity from overfitting." },
        { t: "code", src: `class BetterAtomicNet(nn.Module):
  def __init__(self):
    super().__init__()
    self.layers = nn.Sequential(
      nn.Linear(384, 256), nn.BatchNorm1d(256),
      nn.LeakyReLU(0.01), nn.Dropout(0.2),
      nn.Linear(256, 128), nn.BatchNorm1d(128),
      nn.LeakyReLU(0.01), nn.Dropout(0.2),
      nn.Linear(128, 64), nn.LeakyReLU(0.01),
      nn.Linear(64, 1))` },
        { t: "md", title: "Train and cross-validate" },
        { t: "code", src: `trainer = ANITrainer(model=fold_model, batch_size=812,
                     learning_rate=0.0001, epoch=50,
                     l2=1e-5, device=device)
trainer.train(train_fold, test_fold)
trainer.evaluate(test_fold, draw_plot=True)` },
        { t: "table", head: ["fold", "MAE (kcal/mol)"], rows: [["0", "1.76"], ["1", "1.43"]] },
        { t: "fig", src: "img/ani_parity.png", alt: "Scatter plot of predicted against true molecular energy, hugging the diagonal", cap: "Predicted vs. true energy in hartree, second fold. The line is a perfect prediction." },
        { t: "fig", src: "img/ani_curve.png", alt: "Training and validation loss curves on a log scale over 50 epochs", cap: "Loss per epoch, second fold. Validation loss sits below training loss, which is expected when dropout is on during training." }
      ]
    },
    {
      area: "bio",
      title: "Lake Mendota metagenomics",
      when: "June 2025 – January 2026 · Lawrence Berkeley National Laboratory",
      summary: "A sequence-sorting pipeline and phylogenetic analysis comparing mitochondrial 16S and eukaryotic 18S data from lake samples.",
      tags: ["Bash", "Perl", "BLAST", "MAFFT", "IQ-TREE", "SSUextract"],
      question: "How much do mitochondrial (16S) and eukaryotic (18S) sequences from Lake Mendota overlap, and what does each add to our picture of the lake’s diversity?",
      approach: "Built a Bash and Perl pipeline that sorts and classifies contigs by predicted origin, extracted 16S and 18S sequences, and constructed phylogenetic trees with IQ-TREE. Checked tree robustness with bootstrap support values.",
      result: "Taxonomic overlap between the two marker sets was limited, which shows they complement each other. Wrote up the findings in a report.",
      barLeft: "pipeline", barRight: "how the analysis flowed",
      flow: [
        ["Sort and classify contigs", "Bash, Perl"],
        ["Extract 16S and 18S sequences", "SSUextract"],
        ["Identify sequences", "BLAST"],
        ["Align", "MAFFT"],
        ["Build trees, check bootstrap support", "IQ-TREE"]
      ]
    }
  ],

  /* ---- Credits ---- */
  credits: [
    { title: "Ethics Lead Reader, UC Berkeley CDSS", meta: "Jan 2026 – now",
      text: "Grading and feedback for DATA C104, consistent rubrics across readers, and performance evaluations for junior readers." },
    { title: "Research Intern, Lawrence Berkeley National Laboratory", meta: "Jun 2025 – Jan 2026",
      text: "Metagenomics of Lake Mendota: a contig sorting pipeline, 16S and 18S extraction, phylogenetic trees and a written report." },
    { title: "Debate", meta: "Fall 2020 – May 2026",
      text: "Former top 100 international World Schools debater and nationally ranked collegiate parliamentary debater. It taught me to explain a result to people who disagree with it." }
  ],
  education: [
    { label: "School", text: "UC Berkeley" },
    { label: "Degree", text: "B.A. Data Science, Aug 2024 – May 2028" }
  ],
  tools: [
    { label: "Languages", text: "Python, C++, Java, SQL, Bash" },
    { label: "Libraries", text: "PyTorch, TorchANI, Pandas, NumPy, SciPy, scikit-learn, LightGBM, CatBoost, Seaborn, Plotly" },
    { label: "Workflow", text: "Git, Docker, Linux, Jupyter, VS Code, REST APIs" }
  ],
  coursework: [
    "Linear Algebra, Multivariable Calculus, Probability",
    "Data Structures, Data Engineering",
    "Machine Learning, Modeling"
  ],

  footer: "Set in Helvetica, Anton and Roboto Condensed"
};
