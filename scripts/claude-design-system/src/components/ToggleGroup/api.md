A heading and the `ToggleRow`s under it. The consumer supplies the heading and the rows. Use the divider, without a heading, for a row that acts on every list.

```js
const { ToggleGroup, ToggleRow } = window.mng_web_design_system;
h(ToggleGroup, { heading: 'Newsletters' },
  h(ToggleRow, { nameText: 'Business Breaking News', infoText: 'Alerts about companies and jobs.', status: 'selected', onChange: save }),
  h(ToggleRow, { nameText: 'Daywatch', infoText: 'The day’s top stories.', status: 'selected', onChange: save }))
h(ToggleGroup, { showHeading: false, showDivider: true, 'aria-label': 'All emails' },
  h(ToggleRow, { nameText: 'Unsubscribe from all emails', nameWeight: 'Bold', showInfo: false, onChange: unsubscribeAll }))
```

| Prop | Values | Default |
|---|---|---|
| `size` | `'Desktop'`, `'Mobile'` (sets the rows too) | `'Desktop'` |
| `heading`, `showHeading` | the group's name | `true` |
| `showDivider` | a line above the group | `false` |
| `children` | `ToggleRow`s | |
| `aria-label` | the group's name when there's no heading | |

Put 24px (`mng-spacing-300`) between two groups.
