- New 2026-12-30 (Karl). No gap between the photo and the caption, as in the Photo Carousel.
- The ratios are CSS `aspect-ratio`, so the photo keeps its shape at any width; Figma's heights (216, 288, 384) are for its 384px drawing.

### Behavior (Gherkin)

The same Gherkin as the Figma spec (2026-12-30). Behavior only; sizes, colors and tokens are in the spec above.

```gherkin
Feature: Photo With Caption
  # <figure><img alt="..."><figcaption>; object-fit: cover

  Scenario: The photo's shape doesn't match the frame
    Given a photo with different proportions from its frame
    When the photo is shown
    Then it fills the frame
    And what doesn't fit is cropped evenly from the edges

  Scenario: The column beside the photo gets taller
    Given Ratio is "Fill height"
    When the content beside the photo gets taller
    Then the photo gets taller with it
    And the caption stays at the bottom of the column
```
