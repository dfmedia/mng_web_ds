One setting the reader turns on or off: its name, an optional info button, and a `ToggleSwitch`. The consumer supplies the name, the on / off state and the text behind the info button. Save the change right away; if it can't be saved, put the switch back and show a `MessageBox`.

```js
const { ToggleRow } = window.mng_web_design_system;
h(ToggleRow, { nameText: 'Business Breaking News', infoText: 'Alerts about companies, jobs and the local economy.',
  status: on ? 'selected' : 'unselected', onChange: e => save(e.target.checked) })
h(ToggleRow, { nameText: 'Unsubscribe from all emails', nameWeight: 'Bold', showInfo: false, showDescription: true,
  description: 'Remove me from all current email lists.', status: 'unselected', onChange: unsubscribeAll })
```

| Prop | Values | Default |
|---|---|---|
| `size` | `'Desktop'`, `'Mobile'` | `'Desktop'` |
| `nameText`, `nameWeight` | the name; `'Regular'`, `'Bold'` | `'Regular'` |
| `showInfo`, `infoText`, `infoLabel` | the info button, its Toggletip text, its accessible name | `true`, none, "About <name>" |
| `showDescription`, `description` | 12px text under the row; `strong` for a bold start | `false` |
| `status` / `onChange` | `'unselected'` (off), `'selected'` (on); controlled when `onChange` is given | `'unselected'` |

Put several in a `ToggleGroup`. Reader Dashboard's newsletters and notifications lists use check boxes on purpose; don't swap them for this.
