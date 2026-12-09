Styling prompt for Claude Code
Paste everything under the line below into Claude Code, from the project root.
The prompt
Style the React frontend in frontend/ for a multi-vendor online shop. Right now only the Header exists (src/components/Header.tsx) and App.tsx shows a status message. Do not change any logic, props, state, fetch calls or file structure. Only add styling and, where needed, small wrapper elements and class names.
Constraints
• Plain CSS only (one src/index.css plus optional CSS files next to components). No Tailwind, no UI libraries, no new npm packages.
• Keep all existing TypeScript logic exactly as it is.
• Explain every change in a short comment or in your reply, because I am a student and want to understand the CSS.
Look and feel
• Modern, clean and a bit bold. Dark theme by default.
• Background: near-black navy (around #0b1020). Cards and header: slightly lighter navy (around #141a2e).
• One vivid accent: electric violet (around #7c5cff) with a softer teal (around #2dd4bf) as a secondary highlight.
• Text: off-white (around #e8ecf8) with muted grey-blue (around #8b95b5) for secondary text.
• Rounded corners (12px), soft shadows, subtle borders, smooth 150ms hover transitions.
• Font: the system font stack, with clear size hierarchy.
What to style
1.  The Header: a sticky top bar with the shop name or logo text on the left, and on the right either the "Sign in With Google" button or the signed-in block.
2.  The signed-in block: a round profile photo (40px, not 80px), name and email stacked next to it, a small role badge (hidden when the role is empty), and a "Sign out" button.
3.  Buttons: a primary style (violet, used for Sign in) and a quiet outlined style (used for Sign out), with hover and focus-visible states.
4.  The message line in App.tsx: a banner under the header, with a calm style for info and a red-tinted style for errors such as "Something went wrong. Please try again.".
5.  Responsive: it must look good from 360px wide phones up to desktop. On narrow screens, hide the email and keep only the photo and the Sign out button.
Deliver
• The CSS and the small markup changes.
• A short list of what you changed and why.
• Nothing else: no new features.
Notes for me
• The colors come from general design knowledge, not a live trend search.
• After styling, test sign in, sign out, the cancel message and the error message again, to be sure nothing broke.