// "How to use" — the app's own manual. Update this in the same change as any interaction or badge change.
import { TopBar } from '../components/Chrome';
import { Icon } from '../components/Icon';

export function HelpView() {
  return (
    <div class="screen">
      <TopBar title="How to use" back="/" />
      <main class="page help">
        <section>
          <h2>The basics</h2>
          <p>Each game has a <strong>Route</strong> (ordered steps to follow), a <strong>Handbook</strong> (how the game's mechanics work), <strong>Data</strong> (lookup databases), <strong>Progress</strong> and <strong>More</strong> (notes, search, game settings). In landscape they sit in a rail down the left edge; on a portrait screen they're in the bottom bar.</p>
          <p>Tap <strong><Icon name="next" size={14} /> Next</strong> (at the foot of the left rail in landscape) from anywhere to jump to your first unfinished step. Next is hidden on the phase that holds that step, since you are already there. Opening another page, or a new phase, starts at its top. When you finish a phase, a <strong>Continue</strong> button at the bottom of it takes its place and leads to the next phase. Opening a game returns you to where you left off.</p>
          <p>Choose a platform in the library. If the platform has several games in a series, tap the series tile to see those games. A lone game appears directly on its platform. Guide tiles show the game's cover art when the guide has it; a series or version tile shows its first game's art. Use <Icon name="back" size={14} /> to return to the previous list. Guide tiles show your progress for your mod setup. "Guide draft" or "Guide in progress" means the guide is still being written. To hide drafts from the library, turn off "Show draft guides" in Settings.</p>
          <p>Some games have several versions, such as the original and fan-made ROM hacks. They share one tile showing how many versions there are and which one you're playing. Tap it to pick a version. Each version is its own guide with its own progress, so switching never mixes them up. <strong>Continue</strong> skips the picker and reopens the version you last played.</p>
        </section>

        <section>
          <h2>Font size</h2>
          <p>Open <strong>Settings → Display</strong> from the library, or <strong>More → Game settings</strong> while reading a guide. Use <strong>Smaller text</strong> and <strong>Larger text</strong> to choose 14–28px. The sample and guide text resize immediately; navigation bars stay the same size. Your choice applies to all guides and is saved on this device. <strong>Reset to 17px</strong> restores the default.</p>
          <p><strong>Library cards</strong>, just below, sets how big the game cards in the library are, from Small to Extra large. Bigger cards show larger cover art, console pictures and titles, with fewer cards per row.</p>
        </section>

        <section>
          <h2>Steps</h2>
          <table class="help-table">
            <tbody>
              <tr><th>Tap the title</th><td>Expand / collapse the step</td></tr>
              <tr><th>Tap the circle</th><td>Mark done (tap again to undo)</td></tr>
              <tr><th>Swipe left</th><td>Mark done</td></tr>
              <tr><th>Swipe right</th><td>Skip</td></tr>
              <tr><th>Long-press, or <Icon name="more" size={14} /></th><td>Actions: done, skip, save for later, reset, add note, copy link</td></tr>
            </tbody>
          </table>
          <p><strong>With the Steam Deck controls:</strong> the D-pad or left stick selects the previous or next step (a ring marks it) and reads through an open step before moving past it. <strong>A</strong> ticks the selected step and moves the ring to the next one; after the last step of a phase it moves to the <strong>Continue</strong> button, and <strong>A</strong> again goes to the next phase. <strong>X</strong> opens or closes the selected step, <strong>L1</strong> and <strong>R1</strong> page up and down, and <strong>B</strong> closes an open panel. The same works with keys: the up and down arrows select steps, <strong>Enter</strong> ticks, <strong>Space</strong> opens or closes, <strong>Page Up</strong> and <strong>Page Down</strong> page, and <strong>Escape</strong> closes a panel. On the Deck, give the Game Guides shortcut a controller layout that sends those keys (see the Deck kit README). Touching the screen clears the selection. <strong>Settings → Device info → Controller</strong> shows whether Chrome can read the controller directly.</p>
          <p>Every action shows a small <strong>Undo</strong> pill at the bottom left (next to the rail in landscape) for a few seconds. It never blocks anything and disappears as soon as you tap elsewhere. Expanded steps also end with a big <strong>Done</strong> button on the right, with small <strong>Skip</strong> and <strong>Later</strong> buttons (or <strong>Reset</strong>) to its left. Marking a step done, skipped or saved for later closes it and opens the next unfinished step, with its hidden text already revealed.</p>
        </section>

        <section>
          <h2>Areas</h2>
          <p>Steps played on the same map, in the same town or dungeon, are grouped in an <strong>area</strong>. The area you're in is open, with a grey line down its left side that fills in as its steps get done. Its header shows how many steps are done and, under it, a <strong>Before …</strong> list of what's still open on that map before whatever ends it: a missable step in the warning colour with <Icon name="warn" size={14} />, recommended steps in normal text, optional ones dimmed. The step you're on is left out, since it's open right below. Tap an entry to jump to that step. Check that list before you seize, escape or leave. The step that ends the area is flagged <strong><Icon name="pin" size={14} /> Last step in …</strong> under its title, and a dashed <strong>End of …</strong> line closes the area after it.</p>
          <p>Finished areas fold to a filled row with <Icon name="check" size={14} />, and areas still to come fold to a dashed row with <Icon name="lock" size={14} />; tap any area's header to open or fold it. A <Icon name="warn" size={14} /> on a folded row means a missable step there is still open. Phases with several areas show a bar at the top, one segment per area with its name underneath: solid grey for finished, the current one filling in as you go, empty for still ahead. Only the step you're on is outlined in the game's accent colour; other closed steps are plain rows, and finished ones shrink to their title. The small <Icon name="clock" size={14} /> line under a step's title says when in the map it happens (for example "Turns 1–5").</p>
        </section>

        <section>
          <h2>Boss help</h2>
          <p>Boss and tough-fight steps come in layers so the guide doesn't solve the fight for you. The step itself is the <strong>prep</strong> (levels, team, items, when to save). Below it, <span class="help-legend">Show threats</span> reveals what can wipe you, and after that <span class="help-legend">Show full plan</span> reveals the turn-by-turn strategy. Whatever you open stays open.</p>
          <p>Choose how much shows by default in <strong>Settings → Boss help</strong>, or per game in <strong>More → Game settings</strong>. Missables and death risks are always shown.</p>
        </section>

        <section>
          <h2>Skipping</h2>
          <p>Optional grinds can be skipped at any time. Later steps that depend on a skipped one show an <span class="impact-sample">amber note</span> explaining what's harder and what to do instead. Unskip from the step or from <strong>Progress → Needs attention → Skipped</strong>.</p>
        </section>

        <section>
          <h2>Saving a step for later</h2>
          <p>Some steps can't be finished yet, or you'd rather do them another time. <strong>Save for later</strong> (from the step's actions, or the <strong>Later</strong> button) moves you on without skipping it: the step stays unfinished, so its phase isn't complete, a missable one stays in <strong>Open missables</strong>, and steps that need it stay blocked. Find them all in <strong>Progress → Needs attention → Saved for later</strong>: tap one to jump to it in the route, then mark it done, skip it, or tap <strong>Resume</strong> to put it back on the route.</p>
          <p>When the last open step of the route is done or skipped, a <strong>Guide complete</strong> card appears with a little confetti. Tap anywhere to close it. Steps saved for later still count as open, so finish or skip those first.</p>
        </section>

        <section>
          <h2>Progress dashboard</h2>
          <p><strong>Route</strong> is the ordered walkthrough. <strong>Progress</strong> helps you find what remains: open missables, saved-for-later tasks, skipped tasks and collection goals. Tap an attention count or use <strong>Show tasks</strong> to filter the review list. Unfinished includes skipped and saved-for-later tasks; Completed shows tasks marked done. Only reached phases and the next phase appear.</p>
          <p><strong>Steps completed</strong> counts done steps. <strong>Route handled</strong> also counts skipped steps, but skips do not earn achievements or collectibles. Open a collection category to filter Unfinished, Deferred, Completed or All; Deferred means a linked task is skipped or saved for later. Categories use the guide's own groups, such as classes, recruits or endings.</p>
          <p>Collection goals are inferred from the relevant tasks marked done, not read from your game save. Active mods change the totals without deleting progress. Future names stay hidden, and goals without written steps are counted together until the guide catches up. Use <strong>Show more</strong> to load another ten entries.</p>
        </section>

        <section>
          <h2>Badges</h2>
          <ul class="badge-legend">
            <li><span class="badge b-priority">optional</span> / <span class="badge b-priority">recommended</span> Not needed for the main route; skippable.</li>
            <li><span class="badge b-est">30m</span> Estimated play time.</li>
            <li><span class="badge b-missable"><Icon name="warn" size={14} /></span> Missable: lost forever after a deadline. Open the step to see when.</li>
            <li><span class="badge b-risk"><Icon name="skull" size={14} /></span> Death risk: a character can permanently die here.</li>
            <li>Beside a phase's title, <span class="warn-text"><Icon name="warn" size={14} /> 2</span> counts its open missable steps, and <span class="risk-high"><Icon name="skull" size={14} /> high</span> is its death risk (low, medium or high).</li>
            <li><span class="badge b-verify"><Icon name="help" size={14} /></span> Unverified: the guide isn't fully sure. Open the step and tap the dashed <em>Unverified</em> box to read what's uncertain. A doubt that only concerns one mod shows only while that mod is on.</li>
            <li><span class="badge b-mod"><Icon name="mod" size={13} /> Mod</span> Only applies with a mod you have on. Mods you have off are never named; a boxed note that only applies with a mod off is labelled with your current setup.</li>
            <li><span class="badge b-build"><Icon name="user" size={13} /> Build</span> Added by your character's build, on top of the shared route.</li>
            <li><span class="badge b-skipped">Skipped</span> You skipped this step.</li>
            <li><span class="badge b-later">Later</span> You saved this step for later. It still counts as unfinished.</li>
          </ul>
        </section>

        <section>
          <h2>Spoilers</h2>
          <p>Phases ahead of your progress are locked and show only a neutral title. Tap one to reveal it on purpose. Hidden text inside steps looks <span class="spoiler">like this</span>. Tap it to reveal (it stays revealed). Hidden text in the step you're currently on is revealed automatically. Handbook topics and data entries unlock as you reach them. A data entry can unlock at a different point depending on which mods are on.</p>
        </section>

        <section>
          <h2>Links and lookups</h2>
          <p><span class="ref-sample">Underlined links</span> open handbook topics or data entries in a panel without leaving the step. Drag the panel's handle down, tap outside, or tap <Icon name="close" size={14} /> to close it. <strong>Read first</strong> links (with a <Icon name="book" size={14} />) open the mechanics a step relies on. Long-press a data entry to pin it to the top of the Data tab.</p>
          <p>Video links (<Icon name="play" size={14} />) need internet and open in YouTube. Images open full screen. Pinch to zoom.</p>
          <p>Some guides have a <strong>type lookup</strong>. Tap <strong>My move's type</strong> and pick a type to see what it hits hard, or <strong>Their Pokémon's types</strong> and pick one or two to see what to hit them with. Tap a type again to clear it.</p>
        </section>

        <section>
          <h2>Mods</h2>
          <p>For games with mods, pick your active mods in <strong>More → Game settings</strong>. Steps, handbook sections and data change to match. Your progress is kept when you switch. The <Icon name="mod" size={14} /> chip in the top bar shows how many mods are active.</p>
        </section>

        <section>
          <h2>Characters</h2>
          <p>Games you replay with different characters keep separate progress for each one. The <Icon name="user" size={14} /> chip in the top bar shows who you're playing as. Tap it, or open <strong>More → Characters</strong>, to switch, add, rename, retire or remove a character. Switching takes you back to where that character left off.</p>
          <p>Mods, notes, pins and revealed spoilers are shared by every character of a game, so a new character never hides phases you've already seen. Removing a character removes its progress on every synced device; a copy stays in <strong>Settings → Recovery history</strong>. <strong>Reset progress</strong> clears every character.</p>
          <p>Some games are played through again on harder difficulties. Their route lists each difficulty under its own heading, and phases that repeat show the difficulty after their name, like <em>Act 1 · Elite</em>. Each copy keeps its own checkmarks. A phase can open early once the step it depends on is done, even if earlier phases aren't finished.</p>
          <p>Where a guide offers builds, pick one for the character you're playing as under <strong>More → Characters</strong>. A build can put phases in a different order, add its own steps (marked <span class="badge b-build"><Icon name="user" size={13} /> Build</span>), and suggest shared steps to skip with a <strong>Build: skip</strong> note; skipping stays your call. Changing or clearing the build keeps every checkmark. The same page has per-character options, such as a faster route.</p>
          <p>A choice step shows one button per option. The build's pick has its name beside it and comes first. Tapping an option records your pick and marks the step done; the steps of the other branch disappear. Undo in the toast takes the pick back. Until you pick, the route follows the build's pick.</p>
          <p>With a build, <strong>More → Build</strong> shows its plan: stages, level brackets, goals, the gear plan and its sources. Brackets and goals have their own check circles, and the next bracket also sits above the route list. Tap a row to open it. The <Icon name="trophy" size={14} /> chip in the top bar counts open goals and turns to a <Icon name="warn" size={14} /> warning once the route passes a goal's deadline. <strong>Catch-up</strong> lists build steps behind where you are, for example after changing build.</p>
          <p>On <strong>Progress</strong>, account-wide goals such as achievements count once for the game: any character can earn them, and they stay earned if you remove that character. Other goals count for the character you're playing as. Account-wide goals are marked as such in the lists.</p>
        </section>

        <section>
          <h2>Backups and offline use</h2>
          <p>Keep one guide window open during play. Switch back to the game to keep your place. After a restart, tap <strong>Continue</strong> to reopen your last guide.</p>
          <p>Install from the guide site and use the same Chrome profile in both modes. The site and installed app share progress there, even offline. Stay online until <strong>Settings → Offline files</strong> reports Ready offline. This includes all guides and maps. Tap <strong>Check offline files</strong> to verify the cached build again. Test reopening offline before you travel.</p>
          <p>Guide updates download while you're online. The guide looks for one when it opens and when you return to it. To look right away, tap <strong>Settings → Check for updates</strong>. When the new version has downloaded, an <strong>Update available</strong> bar appears. Tap <strong>Reload</strong> to switch to it, or <strong>Later</strong> to keep reading. Your progress isn't affected. The build time at the bottom of Settings shows which version you have.</p>
          <p>If saving fails, keep the window open. <strong>Export</strong> a copy of your changes, free space and tap <strong>Retry save</strong>. If loading fails, check storage permissions and tap <strong>Retry loading</strong>. Avoid clearing site data.</p>
          <p>For cross-device progress, open <strong>Settings → Cloud sync</strong>, sign in with Google and enable sync on each device. Use the same account. Notes, step choices, pins, mods and reading position travel with you. Display preferences stay local.</p>
          <p>Tap <strong>Sync</strong> for details or to sync now. A dot means work is pending or in flight. A check mark means synced. Changes save locally right away. Progress batches for four seconds and reading position for up to 30 seconds. Wait for the check mark before suspending. Pending, Offline or Sync failed means the other device may have an older copy. Reopen online to retry. For Conflict, compare both versions and choose which to keep. Concurrent note edits are joined.</p>
          <p>To catch up from your actual game save, open the step actions and choose <strong>Mark previous steps complete</strong>. Only untouched required steps without a missable warning are included. Check the count before confirming.</p>
          <p>Resets and restores affect all synced devices. Settings → Recovery history keeps up to 20 recent local snapshots within a size budget. Signing out keeps local data.  Clearing site data can erase it. Use <strong>Settings → Backup → Export</strong> regularly. <strong>Import</strong> merges a backup, keeping the newest status for each step.</p>
          <p>The guide checks for a new version when you open it and when you return to it online (at most every 10 minutes). When one is ready, a bar appears at the bottom. Tap <strong>Reload</strong> when convenient. It never reloads by itself.</p>
        </section>

        <section>
          <h2>Using it alongside a game</h2>
          <p>Install the guide in Desktop Chrome with <strong>Cast, save, and share → Install page as app</strong>. In Gaming Mode, open the same app through its Steam shortcut. Keep it running. <strong>R4</strong> shows or hides it in both modes through the Game Guides Switcher Decky plugin (in Desktop Mode it runs the Game Guides window script). In Gaming Mode the plugin also pauses the game while the guide is up, so the game ignores your buttons; it resumes when you press R4 again or switch with the Steam menu. You can turn pausing off in the plugin's Quick Access panel. The Steam menu still works too. Pause first if the game keeps running in the background.</p>
          <p><strong>Continue</strong> restores the last route, including scroll position on route lists, phases and handbook articles. Phases also remember expanded steps and area choices. <strong>Next</strong> takes you to the current step.</p>
          <p><strong>Settings → Device info</strong> shows the screen size and storage status. <strong>Switch diagnostics</strong> keeps recent visibility and focus events and browser frame timings in memory. Clear them to start another trial. A restart clears them too.</p>
        </section>
      </main>
    </div>
  );
}
