# Svelte warnings to work on

```txt
transforming...
class_directive_deprecated !!!!!!!!!!!!
9:48:46 AM [vite-plugin-svelte] src/routes/admin/+page.svelte:186:17 `class:` directives are deprecated. Use a `class` attribute with an object or array instead
https://svelte.dev/e/class_directive_deprecated
184:       </div>
185:       {#each dayMap[day] as featuredOne (featuredOne.id)}
186:         <article class:selected={featuredOne.human.id === selected.id}>
                                                                           ^
187:           <div>
188:             <a
action_deprecated !!!!!!!!!!!!
class_directive_deprecated !!!!!!!!!!!!
9:48:46 AM [vite-plugin-svelte] src/routes/human/[serial=integer]/+page.svelte:260:4 Actions (`use:`) are deprecated. Use attachments (`{@attach ...}`) instead
https://svelte.dev/e/action_deprecated
258:     action={serial}
259:     method="post"
260:     use:enhance={() => {
           ^
261:       // prevent default callback from resetting the form
262:       return async ({ result }) => {
9:48:46 AM [vite-plugin-svelte] src/routes/human/[serial=integer]/+page.svelte:346:8 `class:` directives are deprecated. Use a `class` attribute with an object or array instead
https://svelte.dev/e/class_directive_deprecated
344:       <button
345:         class="footnotes plain"
346:         class:bracks={!isClean(knownFor)}
                                              ^
347:         onclick={(e) => {
348:           e.preventDefault();
class_directive_deprecated !!!!!!!!!!!!
9:48:46 AM [vite-plugin-svelte] src/lib/components/ExtensionPromo.svelte:67:16 `class:` directives are deprecated. Use a `class` attribute with an object or array instead
https://svelte.dev/e/class_directive_deprecated
65:               <img
66:                 alt="Install"
67:                 class:available={info.storeUrl}
                                                   ^
68:                 src={`/extension/browser/${info.browser}_64x64.png`}
69:                 title={info.storeUrl ? "Store Listing" : "Coming Soon"}
class_directive_deprecated !!!!!!!!!!!!
9:48:46 AM [vite-plugin-svelte] src/lib/components/Era.svelte:13:9 `class:` directives are deprecated. Use a `class` attribute with an object or array instead
https://svelte.dev/e/class_directive_deprecated
11: <div class="era-viewport">
12:   {#each eras as shownEra (shownEra)}
13:     <div class:mine={shownEra === era} class:era>
                                          ^
14:       {shownEra}
15:     </div>
class_directive_deprecated !!!!!!!!!!!!
class_directive_deprecated !!!!!!!!!!!!
9:48:46 AM [vite-plugin-svelte] src/lib/components/FeaturedSplash.svelte:34:30 `class:` directives are deprecated. Use a `class` attribute with an object or array instead
https://svelte.dev/e/class_directive_deprecated
32:
33: {#if anyFeatureds}
34:   <div class="featuredSplash" class:open>
                                            ^
35:     <section class="head">
36:       <img src="/icons/trumpet-svgrepo-com.svg" alt="trumpet" />
9:48:46 AM [vite-plugin-svelte] src/lib/components/FeaturedSplash.svelte:67:40 `class:` directives are deprecated. Use a `class` attribute with an object or array instead
https://svelte.dev/e/class_directive_deprecated
65:   <ul>
66:     {#each featured as human, i (human.id)}
67:       <li style="--animation-order:{i}" class:open>
                                                      ^
68:         <a href={resolve("/human/[serial=integer]", human)}>
69:           <div class="top">
class_directive_deprecated !!!!!!!!!!!!
9:48:46 AM [vite-plugin-svelte] src/lib/components/PostLengthChecker.svelte:12:5 `class:` directives are deprecated. Use a `class` attribute with an object or array instead
https://svelte.dev/e/class_directive_deprecated
10: </script>
11:
12: <div class:valid={isTweetable(text)}>
                                        ^
13:   {text.length}
14: </div>
class_directive_deprecated !!!!!!!!!!!!
9:48:46 AM [vite-plugin-svelte] src/lib/components/Share.svelte:70:41 `class:` directives are deprecated. Use a `class` attribute with an object or array instead
https://svelte.dev/e/class_directive_deprecated
68:   </svg>
69:   <div class="sharer-viewport">
70:     <div class="fullbox sharer-messages" class:moving>
                                                         ^
71:       <strong class="fullbox hidden" aria-hidden="true">
72:         {messages[nextMessageIndex]}
class_directive_deprecated !!!!!!!!!!!!
9:48:46 AM [vite-plugin-svelte] src/lib/components/PropsBox.svelte:47:22 `class:` directives are deprecated. Use a `class` attribute with an object or array instead
https://svelte.dev/e/class_directive_deprecated
45: <section class="box">
46:   {#each sourcedProps as prop (prop.name)}
47:     <div class="name" class:top-ten={prop.rank > 0}>
                                                       ^
48:       {#if prop.source === "wikimedia"}
49:         <svg width="20" height="20" viewBox="0 0 20 20">
action_deprecated !!!!!!!!!!!!
class_directive_deprecated !!!!!!!!!!!!
9:48:46 AM [vite-plugin-svelte] src/lib/components/ThemeSwitch.svelte:21:22 Actions (`use:`) are deprecated. Use attachments (`{@attach ...}`) instead
https://svelte.dev/e/action_deprecated
19:
20: <div class="appearance">
21:   <form method="POST" use:enhance={submitUpdateTheme}>
                                                         ^
22:     <span class="caption">Theme</span>
23:     <button
9:48:46 AM [vite-plugin-svelte] src/lib/components/ThemeSwitch.svelte:31:12 `class:` directives are deprecated. Use a `class` attribute with an object or array instead
https://svelte.dev/e/class_directive_deprecated
29:         : 'light'}&redirectTo={page.url.pathname}"
30:     >
31:       <span class:checked={pressed} class="check">
                                       ^
32:         <span class="icon">
33:           <svg width="32" height="32" viewBox="0 0 24 24">




```
