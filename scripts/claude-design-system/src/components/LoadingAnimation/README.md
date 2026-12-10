# LoadingAnimation

The loading animation with its message: the **Newspaper pulse** or the **Spinner**, with a short message and animated dots under it. Use it in the area that is waiting for content (the For You feed while it picks stories, a panel while a longer step runs).

**Part of:** Core · **Figma:** [Loading Animation page](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7682-25714) (Spinner Container `7682:25714`, Newspaper Pulse Container `7715:26486`) · **Spec:** the two containers' Specifications and Gherkin. Figma has no Loading Animation component set; this component is built from those two documented animations (2026-12-10, Karl).

## Use

```js
const { LoadingAnimation } = window.mng_web_design_system;
h(LoadingAnimation, {})                                                   // Newspaper pulse, "Picking your stories..."
h(LoadingAnimation, { type: 'Spinner', message: 'Loading more stories' })
```

| Prop | Values | Default |
|---|---|---|
| `type` | `'Newspaper pulse'`, `'Spinner'` | `'Newspaper pulse'` |
| `message` / children | the message under the animation (`role="status"`); `false` hides it | `'Picking your stories'` |
| `showDots` | three bold dots after the message that fade in turn (2s cycle) | `true` |

The wrapper is `aria-busy="true"`; replace the whole component with the content when it arrives. It centers itself in its container and has no padding of its own.

## Build notes

- **Newspaper pulse** (Newspaper Pulse Container; the panel loading screen in Body Content=Loading, Karl 2026-11-24, A2b): the icon font's `newspaper` glyph, 96 × 96, `color/gray/300` (3.8:1 on white; decorative). It fades to about a third and shrinks slightly, then returns, once every 3s (`opacity` 1 → 0.33 → 1, `scale` 1 → 0.92 → 1, ease-in-out, the same keyframes as Body). Message: Noto Sans Regular 18 / 140%, `color/gray/min` (18.4:1 on white), 24px (`spacing/300`) below the newspaper.
- **Spinner** (Spinner Container, "In a content area"): the Spinner, 48px, On light; message Noto Sans Regular 16, `color/gray/min`, 16px (`spacing/200`) below.
- **Dots:** three bold periods after the message, kept on the last word's line, each fading in about 0.33s after the last, a 2s cycle.
- **Reduced motion:** the newspaper stays still and the dots keep fading in turn (Karl, 2026-12-07, the panel loading screen's rule); the Spinner turns once every 2s (its own rule). The Newspaper Pulse Container's spec text on the Loading Animation page still says the dots stop; the Embedded Login page's spec was updated on 2026-12-08 and is followed here (logged for Karl).
- **Accessibility:** wrapper `aria-busy="true"`; the message is `role="status"` (`aria-live="polite"`); the newspaper, the Spinner and the dots are `aria-hidden`.
- **Differences from the For You prompt (2026-12-10):** the prompt asked for a 35% low point with no shrink, a 16px message 16px below for both types, and the dots holding still with reduced motion. Karl (2026-12-10): follow the design system, so the values above are Figma's.
- **Motion and opacity tokens** (2026-12-10): `motion/duration/3000` with `motion/easing/ease-in-out` (pulse), `motion/duration/2000` with `motion/easing/ease` (dots), `opacity/33` (the pulse's low point). The 0.92 scale and the dots' 0.33s steps have no token.
- New 2026-12-10 (For You). Body's own loading screen (Embedded Login) isn't changed.

### Behavior (Gherkin)

```gherkin
Feature: Loading animation
  # Wrapper aria-busy="true"; the message is role="status"; the animation and the dots are aria-hidden

  Scenario Outline: Content is loading with the <type>
    Given the reader is waiting for content
    When the <type> loading animation shows
    Then <animation>
    And the message shows <gap> under it, with dots that fade in turn every 2 seconds

    Examples:
      | type            | animation                                          | gap  |
      | Newspaper pulse | the newspaper pulses, one cycle every 3 seconds    | 24px |
      | Spinner         | the spinner turns, one turn every 0.8 seconds      | 16px |

  Scenario: The reader prefers reduced motion
    Given the reader's device asks for reduced motion
    When the loading animation shows
    Then the newspaper stays still
    And the dots after the message keep fading in turn
    # The Spinner keeps turning, once every 2 seconds

  Scenario: The content arrives
    Given the loading animation is showing
    When the content is ready
    Then the content replaces the loading animation
```
