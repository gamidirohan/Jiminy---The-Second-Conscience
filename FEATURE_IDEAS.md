# 🧠 Jiminy Frontend — Feature Ideation Bible

> **Vision:** Jiminy is not an app — it's a **second conscience**. An always-on, context-aware, multi-modal AI layer that sits between you and every conversation, codebase, and decision.

---

## 🏗️ Architecture & Modes

### 🔀 Modal Architecture — "Conscience Modes"

The app should operate in **distinct cognitive modes** that the user can switch between, but also allow Jiminy to seamlessly shift modes autonomously when acting as an agent.

| Mode | Purpose | Key UI |
|------|---------|--------|
| **🧠 Brain** | Real-time conversational co-pilot (meetings, interviews) | Split-panel: My Speech / Other Speech / AI Suggestions |
| **💻 Code** | Code assistant, screenshot analysis, debugging | Chat + code editor + solution viewer |
| **💬 Chat** | Free-form AI conversation (like ChatGPT) | Full-screen chat with rich rendering |
| **🎯 Goals** | Goal-oriented agent mode (plan → execute → verify) | Goal tracker + context panel + progress timeline |
| **📊 Dashboard** | Analytics, session history, performance tracking | Stats cards + charts + session list |
| **⚙️ Command** | Terminal-like power-user interface | Command palette + output log |

### 🤖 Agentic Mode — "Autopilot"

- **Always-on background agent** that listens, thinks, and acts even when user isn't directly interacting
- **Autonomous task chains**: "Hey Jiminy, prepare me for tomorrow's standup" → fetches calendar, reviews git commits, drafts talking points, surfaces unresolved PRs
- **Proactive interrupts**: Jiminy detects a question directed at you in a meeting and surfaces a suggested answer in real-time — you choose to speak it or dismiss
- **Agent-initiated mode switches**: If user is in Chat mode discussing code, Jiminy can suggest "Want me to switch to Code mode and analyze this?"

---

## ✨ Feature Ideas by Category

---

### 🎤 Voice & Audio Intelligence

#### 1. **Multi-Stream Audio Capture**
- Capture **microphone** (your voice) AND **system audio** (other people, app sounds) simultaneously
- Use WASAPI loopback on Windows, virtual audio devices on Mac/Linux
- Split into separate channels with independent VAD

#### 2. **Speaker Diarization**
- Identify and label different speakers automatically (Speaker 1, Speaker 2, etc.)
- Let users name speakers after detection: "That's my manager Sarah"
- Per-speaker transcript coloring and filtering

#### 3. **Emotion & Tone Analysis**
- Real-time sentiment detection from voice (nervous, confident, frustrated, excited)
- Visual indicators: subtle color shifts in the speech panels
- Post-session mood timeline: "You seemed most confident when discussing the hash map approach"

#### 4. **Smart Silence Detection**
- Detect awkward pauses and surface quick prompts: "You could mention…" or "A good follow-up might be…"
- Configurable silence threshold (2s, 5s, 10s)

#### 5. **Voice Commands**
- "Hey Jiminy, take a screenshot", "Jiminy, debug this", "Jiminy, what's the time complexity?"
- Wake word detection using on-device model
- Voice-activated mode switching: "Jiminy, switch to code mode"

#### 6. **Real-Time Translation**
- Live translation of other speaker's speech into user's preferred language
- Subtitle overlay mode for multilingual meetings
- Support for 20+ languages

#### 7. **High-Quality Local TTS (KittenTTS)**
- **KittenTTS Integration**: Use `kittentts-0.8.1` for high-quality, GPU-less voice synthesis.
- Natural voices: Jasper, Bella, Luna, Bruno, Rosie, Hugo, Kiki, Leo.
- AI reads suggestions or answers in real-time through system audio or Tabbie speaker.
- **Whisper-back mode**: AI reads suggestions quietly through earbuds.

#### 8. **Voice Cloning / TTS**
- Text-to-speech for AI responses using a natural voice
- Optional: clone user's voice for rehearsal/practice
- Whisper-back mode: AI reads suggestions quietly through earbuds

---

### 💻 Code Intelligence

#### 8. **Live IDE Integration**
- VSCode extension that syncs with Jiminy
- Capture current file, cursor position, selected text, terminal output
- Auto-detect when user is stuck (no edits for 30s) and proactively offer help
- Bi-directional: Jiminy can push code edits back into VSCode

#### 9. **Multi-Screenshot Workflow**
- Capture multiple screenshots from different parts of the problem
- AI stitches together context: problem statement + constraints + examples + your code
- Visual diff between screenshots: "This changed since your last capture"

#### 10. **Code Execution Sandbox**
- Run generated code in an isolated sandbox (Python, JS, Java, etc.)
- Show output, runtime, memory usage
- Compare user's solution vs. AI's solution side-by-side with test cases

#### 11. **DSA Pattern Recognition**
- Auto-detect problem patterns: Two Pointers, Sliding Window, BFS/DFS, DP, etc.
- Show template solutions for the detected pattern
- Interactive pattern learning: "This is a classic Sliding Window problem because…"

#### 12. **Complexity Visualizer**
- Animated visualization of time/space complexity
- Interactive graph showing how O(n²) vs O(n log n) scales with input size
- Before/after optimization comparisons

#### 13. **Code Review Mode**
- Paste or screenshot code for instant review
- Categorized feedback: bugs, style, performance, security, readability
- Severity ratings with inline annotations

#### 14. **Git-Aware Context**
- Read current git branch, recent commits, diff
- "Debug this regression" — auto-detect what changed
- PR review assistant: summarize changes, find potential issues

#### 15. **Whiteboard Mode**
- Draw diagrams, flowcharts, trees, graphs
- AI understands drawings and provides feedback
- Auto-generate code from whiteboard sketches

---

### 🧠 Memory & Personalization (RAG System)

#### 16. **Long-Term Memory**
- Remember past conversations, solutions, mistakes
- "Remember how I solved that linked list problem last week? What approach did I use?"
- Spaced repetition: surface past problems for review at optimal intervals

#### 17. **Knowledge Base Builder**
- Upload documents, PDFs, notes, code repos
- Auto-chunk and embed into ChromaDB
- Personal knowledge graph visualization

#### 18. **Learning Profile**
- Track strengths and weaknesses across DSA topics
- Adaptive recommendations: "You struggle with graph problems — let's practice"
- Skill radar chart that evolves over time

#### 19. **Context Stacking**
- Layer multiple contexts: "I'm in a system design interview for a ride-sharing app"
- Auto-pull relevant architecture patterns, scaling strategies, trade-offs
- Interview mode vs. actual work mode contexts

#### 20. **Session Memory**
- Full session playback: audio + transcript + screenshots + AI responses synced on a timeline
- Searchable session archive: "Find the session where we discussed binary trees"
- Session diffing: compare two practice sessions

---

### 🎯 Goals & Task Management

#### 21. **Goal-Oriented Agent**
- Set goals: "Get ready for my Google interview in 2 weeks"
- Jiminy creates a study plan, tracks progress, adjusts based on performance
- Daily check-ins: "Today let's focus on dynamic programming"

#### 22. **Meeting Prep Agent**
- Pull calendar events, previous meeting notes, relevant docs
- Auto-generate talking points and questions to ask
- Post-meeting: auto-summarize, extract action items, send follow-ups

#### 23. **Smart Reminders**
- Context-aware reminders: "You mentioned following up on the API design — should I remind you?"
- Location/time/context triggers
- Gentle nudges vs. hard reminders

#### 24. **Progress Tracking**
- Visual timeline of interview prep progress
- Problems solved, success rate, average time
- Streak tracking and gamification

---

### 🖥️ UI/UX Enhancements

#### 25. **Command Palette (Ctrl+K)**
- Universal command palette for everything
- Fuzzy search across all features, pages, past sessions, solutions
- Quick actions: "Switch to dark mode", "Start recording", "New goal"

#### 26. **Picture-in-Picture Mode**
- Ultra-compact floating widget showing just the essentials
- Expand on hover for more detail
- Always-on-top mini transcription window

#### 27. **HUD Overlay Mode**
- Semi-transparent overlay on top of any application
- Real-time suggestions appear as subtle floating cards
- Click-through for underlying apps, interactive for Jiminy elements

#### 28. **Split View**
- View two modes simultaneously (e.g., Brain + Code)
- Drag to resize panels
- Snap layouts: 50/50, 70/30, PiP corner

#### 29. **Theme Engine**
- Multiple premium dark themes: Midnight, Cyberpunk, Nord, Solarized, Dracula
- Custom accent color picker
- Dynamic themes that change based on mode (warm for meetings, cool for coding)

#### 30. **Notification Center**
- Centralized notification hub
- AI insights: "You've been coding for 2 hours — take a break?"
- Webhook events, session updates, goal milestones

#### 31. **Gesture Controls (Tabbie Integration)**
- Hand gesture recognition through webcam
- Thumbs up to accept suggestion, wave to dismiss
- Head nod detection for hands-free confirmation

#### 32. **Accessibility**
- High contrast mode
- Screen reader support
- Keyboard-only navigation
- Dyslexia-friendly font option

#### 33. **Onboarding Wizard**
- Interactive tutorial for first-time users
- Persona selection: "I'm a college student", "I'm preparing for FAANG", "I'm a professional"
- Feature discovery tips that appear contextually

#### 34. **Responsive Floating Window**
- Smart auto-positioning: move to non-obstructive corners
- Auto-resize based on content importance
- "Peek" mode: shows only 1-line summary, expands on interaction

---

### 🔗 Integrations & Ecosystem

#### 35. **Calendar Integration**
- Google Calendar / Outlook sync
- Auto-prep before scheduled interviews/meetings
- Post-event auto-save notes and transcript

#### 36. **LeetCode / HackerRank Integration**
- Auto-detect problem from browser via extension
- Track problems solved across platforms
- Sync progress with Jiminy's learning profile

#### 37. **Notion / Obsidian Sync**
- Export session summaries and solutions to note-taking apps
- Two-way sync: import study notes as context for Jiminy
- Auto-tag and organize by topic

#### 38. **Discord / Slack Bot**
- Share solutions and explanations to channels
- Collaborative problem-solving sessions
- "/jiminy explain" command in chat

#### 39. **Browser Extension**
- Capture coding problems from any website
- One-click "Send to Jiminy" from LeetCode, GeeksforGeeks, etc.
- Inline AI assistance on documentation pages

#### 40. **Tabbie Hardware Bridge**
- Desktop buddy reactions based on AI analysis
- Physical LED indicators: green = good, red = error detected
- Tabbie speaks suggestions via its speaker
- Pet Tabbie for encouragement / break reminders

#### 41. **Mobile Companion**
- Phone app for reviewing sessions on the go
- Voice-only mode for walking/commuting practice
- Push notifications for study reminders

---

### 🔒 Privacy & Security

#### 42. **Local-First Processing**
- All STT processing on-device (Whisper, Silero VAD)
- Optional: route through local LLM (Ollama, LM Studio)
- Zero cloud dependency mode

#### 43. **Selective Recording**
- Choose what gets saved: audio, transcript, screenshots, solutions
- Auto-redact sensitive information (emails, API keys, passwords)
- Ephemeral sessions that auto-delete after 24 hours

#### 44. **Encrypted Storage**
- AES-256 encryption for all stored data
- Biometric unlock option
- Secure export/import for data portability

---

### 🎮 Gamification & Social

#### 45. **Practice Arena**
- Timed coding challenges with AI evaluation
- Difficulty levels that adapt to skill
- Mock interview simulations with AI interviewer

#### 46. **Achievement System**
- Badges for milestones: "500 Problems Solved", "Binary Tree Master", "7-Day Streak"
- Progress bars for topic coverage
- Shareable achievement cards

#### 47. **Study Groups / Multiplayer**
- Invite friends to collaborative sessions
- Shared whiteboard for pair programming
- Live leaderboard for competitive practice

#### 48. **Daily Challenge**
- One new problem every day matched to your weakness
- 5-minute speed round option
- Global community stats comparison

---

### 🧪 Experimental / "Moonshot" Ideas

#### 49. **Screen Understanding**
- Continuous screen analysis (not just screenshots)
- Jiminy sees what you see and offers contextual help
- "I notice you're on a stack overflow page about recursion — want me to explain it differently?"

#### 50. **Predictive Typing**
- Ghost text suggestions in the code editor
- Auto-complete for interview answers (like GitHub Copilot but for speech)
- Pre-generate likely follow-up questions and draft answers

#### 51. **Digital Twin**
- Train a model on your coding style, speech patterns, knowledge base
- "How would I typically approach this problem?" — AI responds in your style
- Practice mode: argue with your own digital twin about approaches

#### 52. **Biometric Integration**
- Heart rate monitoring (smart watch integration)
- Stress level detection → auto-adjust AI behavior (more encouragement when stressed)
- Optimal focus detection: "Your focus is peaking — this is a good time for hard problems"

#### 53. **AR/VR Mode**
- Code visualization in 3D space
- Walk through data structures
- Virtual whiteboard that persists in physical space

#### 54. **Multi-Agent Collaboration**
- Multiple AI agents working together: Coder, Reviewer, Interviewer, Coach
- Agents debate approaches before presenting the best one
- Different agent personas for different contexts

#### 55. **Feed / Discovery**
- Personalized feed of problems, articles, tips
- "Trending in your community" section
- AI-curated content based on your goals and gaps

---

## 📐 Priority Matrix

| Impact | Effort | Features |
|--------|--------|----------|
| 🔴 High / 🟢 Low | Quick wins | Command Palette, Theme Engine, Voice Commands, Notification Center |
| 🔴 High / 🟡 Med | Core value | IDE Integration, Speaker Diarization, Memory System, Goal Agent |
| 🔴 High / 🔴 High | Big bets | Screen Understanding, Multi-Agent, Code Sandbox, Digital Twin |
| 🟡 Med / 🟢 Low | Easy extras | Gesture Controls, Achievement System, Daily Challenge |
| 🟡 Med / 🔴 High | Future vision | AR/VR, Biometrics, Voice Cloning, Multi-player |

---

## 🗺️ Suggested Roadmap

### Phase 1: Solid Foundation (Weeks 1-4)
- [ ] Command Palette (Ctrl+K)
- [ ] Theme Engine with 3+ themes
- [ ] Voice Commands (basic)
- [ ] Onboarding Wizard
- [ ] Notification Center
- [ ] Session History / Playback
- [ ] Fix all current UX edge cases

### Phase 2: Intelligence Layer (Weeks 5-10)
- [ ] Speaker Diarization
- [ ] System Audio Capture (WASAPI)
- [ ] Long-Term Memory (ChromaDB RAG)
- [ ] Learning Profile & progress tracking
- [ ] DSA Pattern Recognition
- [ ] Code Execution Sandbox

### Phase 3: Agent Mode (Weeks 11-16)
- [ ] Goal-Oriented Agent
- [ ] Meeting Prep Agent
- [ ] Calendar Integration
- [ ] IDE Integration (VSCode Extension)
- [ ] Proactive Suggestions
- [ ] Multi-Agent Collaboration

### Phase 4: Ecosystem (Weeks 17-24)
- [ ] Browser Extension
- [ ] LeetCode/HackerRank Integration
- [ ] Notion/Obsidian Sync
- [ ] Mobile Companion App
- [ ] Tabbie Hardware Bridge
- [ ] Practice Arena & Gamification

### Phase 5: Moonshots (Ongoing)
- [ ] Screen Understanding
- [ ] Digital Twin
- [ ] Biometric Integration
- [ ] AR/VR Exploration
- [ ] Voice Cloning / TTS
- [ ] Predictive Typing

---

> *"A conscience doesn't just react — it anticipates, remembers, and guides."*
