<instructions>
This file powers chat suggestion chips. Keep it focused and actionable.

# Be proactive
- Suggest ideas and things the user might want to add soon.
- Include important omissions, such as accessibility, SEO, and bug fixes.
- Look for bugs and edge cases the user might be missing.

# Rules
- Wrap each task in a `<todo id="todo-id">` and `</todo>` tag pair.
- The first line is the required title; the second line is an optional description.
- Keep ids short and stable; remove stale tasks and rank by impact and user value.
- Aim for 3–5 high-impact tasks, balancing quick wins and larger improvements.
</instructions>
<todos>
<todo id="add-rsvp-form-state">
Hook RSVP form fields to local state and a submit handler.
Implement controlled inputs, validation messages, and a success/error submit state.
</todo>
<todo id="wire-modal-interactions">
Enable open/close interactions for mobile menu and modals.
Add state and event handlers so LoginModal, PreviewModal, and menu toggles are actually interactive.
</todo>
<todo id="optimize-heavy-media">
Improve performance for hero/video-heavy sections.
Lazy-load non-critical media and defer offscreen effects to reduce first render cost and avoid preview timeouts.
</todo>
</todos>
