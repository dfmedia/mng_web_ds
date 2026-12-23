A question with a short list of check boxes (several can be selected) or radio buttons (only one can ever be selected), and one error row under the whole list. The consumer supplies the question, the choices, the chosen value and the error. For one check box use `CheckboxTerms`.

```js
const { ChoiceGroup } = window.mng_web_design_system;
h(ChoiceGroup, { groupLabel: 'Alerts to Get', choices: ['Breaking news', 'Weather', 'Sports'],
  value: topics, onChange: setTopics,
  showError: submitted && !topics.length, errorMessage: 'Please choose at least one alert.' })
h(ChoiceGroup, { type: 'Radio', groupLabel: 'How Often', name: 'frequency',
  choices: [{ value: 'instant', label: 'As it happens' }, { value: 'daily', label: 'Once a day' }],
  value: often, onChange: setOften })
```

| Prop | Values | Default |
|---|---|---|
| `type` | `'Checkbox'`, `'Radio'` | `'Checkbox'` |
| `size` | `'Desktop'`, `'Mobile'` (error text only) | `'Desktop'` |
| `groupLabel` | the question | 'Group Label' |
| `choices` | strings, or `{ value, label, disabled }` | three samples |
| `value` / `defaultValue` / `onChange(value)` | an array for Checkbox, one value for Radio | nothing chosen |
| `showError` / `errorMessage` | one message under the list, linked to the group | `false` / 'Please choose an option.' |

Write the error message for the question it belongs to; the default is a sample. Put 16px (`mng-spacing-200`) between two groups. On submit, move focus to the first field with an error.
