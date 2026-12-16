# Migrating legacy form fields

How a `@agentero/ui` `Field<X>` call site moves to this design system. The
adoption tickets are PF-6947 (`producerflow/mono`) and MKT-1585
(`agentero/mono`).

## The rule

A legacy `Field<X>` maps to the new **`Form<X>`**, never to the new
presentational `Field<X>`.

The names collide but the layers do not. The legacy `Field<X>` is bound to
react-hook-form: it calls `register` and reads `formState.errors` itself. Its
equivalent here is `Form<X>`, which does the same through `useController`. The
new `Field<X>` is the presentational layer underneath, with no form library in
it — reach for it only when the layout is not the standard one and you are
wiring `useController` yourself.

| Legacy                             | Here                                                                   |
| ---------------------------------- | ---------------------------------------------------------------------- |
| `Form.Root` (wraps `FormProvider`) | `Form.Root` from `@agentero/design-system/form`                        |
| `FieldText`                        | `FormText` from `@agentero/design-system/form-text`                    |
| `FieldPhoneNumber`                 | `FormTel` from `@agentero/design-system/form-tel`                      |
| `FieldNumber`                      | `FormNumber` from `@agentero/design-system/form-number`                |
| `FieldInteger`                     | `FormInteger` from `@agentero/design-system/form-integer`              |
| `FieldPassword`                    | `FormPassword` from `@agentero/design-system/form-password`            |
| `FieldSelect`                      | `FormSelect` from `@agentero/design-system/form-select`                |
| `FieldCombobox`                    | `FormCombobox` from `@agentero/design-system/form-combobox`            |
| `FieldRadio`                       | `FormRadioGroup` from `@agentero/design-system/form-radio-group`       |
| `FieldCheckboxGroup`               | `FormCheckboxGroup` from `@agentero/design-system/form-checkbox-group` |
| `FieldDate`                        | `FormDate` from `@agentero/design-system/form-date`                    |
| Other `Field<X>`                   | their `Form<X>`, as each control lands                                 |

## Prop mapping for `FieldText` → `FormText`

| Legacy                                                                                        | Here                                | Note                                                                                              |
| --------------------------------------------------------------------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------- |
| `name`, `label`, `optional`, `disabled`                                                       | same                                |                                                                                                   |
| `help`                                                                                        | `description`                       | the helper text under the control                                                                 |
| `description`                                                                                 | `tooltip`                           | legacy passed it to the label as `info`, an info tooltip                                          |
| `type`, `placeholder`, `maxLength`, `autoComplete`, `autoFocus`, `onPaste`, `onFocus`, `size` | `inputProps`                        | everything the `<input>` itself takes                                                             |
| `onChange`, `onBlur`                                                                          | `inputProps`                        | they run after react-hook-form's, which are already wired                                         |
| `id`                                                                                          | `controlId` on the field            | ids are generated; set this one only when something outside must point at the control             |
| `defaultValue`                                                                                | `useForm`'s `defaultValues`         | the form owns the initial value; `FormText` never takes one, so it moves up to the `useForm` call |
| `minValue`, `maxValue`                                                                        | `inputProps.min` / `inputProps.max` | native attributes on the `<input>`                                                                |
| `aria-label`                                                                                  | —                                   | not in v1: every field is labelled                                                                |
| `displayErrorMessage={false}`                                                                 | —                                   | not in v1: render the primitives directly for a field whose message lives elsewhere               |
| `getReadonlyValue`                                                                            | —                                   | the read-only view belongs to dynamic forms, not to this layer                                    |
| `nested`                                                                                      | —                                   | it only changed the spacing; the fields it marked go in a `Form.Dependent` (see below)            |
| `children` (nested sub-fields)                                                                | `Form.Dependent`, a sibling         | see below                                                                                         |
| `valueAsNumber`                                                                               | —                                   | see below                                                                                         |

`required` is new and separate: it marks the field visually and natively.
Validation stays in `rules` or in the form's resolver, and `rules.required`
does not mark the field.

## Fields another field reveals

Legacy fields took the sub-fields an answer reveals as `children`, and marked
them `nested` for a top margin. Here they are siblings: render a
`Form.Dependent` right after the field that asks, with that field's `name`,
and keep the condition in the app. The block keeps the legacy look, with no
indent, and is named after the question, so a screen reader announces it.

```tsx
const hasClaims = useWatch({ control: methods.control, name: 'hasClaims' });

return (
	<>
		<FormRadioGroup name="hasClaims" label="Any claims in the last five years?">
			…
		</FormRadioGroup>
		{hasClaims === 'yes' && (
			<Form.Dependent name="hasClaims">
				<FormInteger name="claimCount" label="How many?" />
			</Form.Dependent>
		)}
	</>
);
```

Outside a form, `Field.Dependent` does the same with `aria-labelledby` set to
the label's id (`labelId` on the asking field's `Field.Root`).

## Coercion gates the migration

`FormText` binds the value with `useController`, and react-hook-form does not
accept `valueAsNumber`, `valueAsDate` or `setValueAs` there — it excludes them
from `UseControllerProps['rules']`. The value therefore reaches the form as a
**string**.

So, before migrating a call site:

- **The legacy field did not coerce** → the value was already a string, the
  schema already accepts a string, and it makes no difference whether the form
  validates with zod or with yup. Migrate it.
- **The legacy field coerced** (`valueAsNumber` on `FieldText`, or
  `registerOptions={{ valueAsNumber | valueAsDate | setValueAs }}` on the
  numeric fields) → do not migrate it to `FormText`. Wait for the `Form<X>` of
  that control, which owns its own value mapping and can convert before storing.
  Migrating it anyway changes the submitted type, and a schema that does not
  cast breaks: `z.number()` rejects `"60"`, while `yup.number()` would cast it.
  When the form is typed (`useForm<Values>` and `<FormText<Values>`, or
  `control`), the type system enforces this: `name` only accepts paths whose
  value is a string (`FormTextPath`), so a `z.number()` field fails to compile
  rather than at validation.

Find them with:

```sh
rg 'valueAsNumber|valueAsDate|setValueAs' --glob '!**/node_modules/**' -t ts
```

Known blocked call sites, all the same field and all in `producerflow/mono`
(`ownershipPercentage`, typed `z.number()` in
`modules/agencies/ui/individualForm/useIndividualForm.ts`):

- `producerflow-ui/modules/agencies/ui/individualForm/OwnershipPercentageField.tsx`
- `producerflow-ui/modules/agencies/ui/shared/IndividualFormFields.tsx`
- `producerflow-ui/modules/agencies/ui/shared/FirmFormFields.tsx`

`agentero/mono` has no coercing `FieldText`; its `valueAsNumber` and
`setValueAs` sit on `FieldInteger`, which migrates to
[`FormInteger`](#fieldinteger--forminteger) and stores a number.

## Validation library

This layer never sees it. `Form.Root` takes the `useForm()` instance from
outside, so the resolver is the consumer's: zod and yup both work, including
side by side in the same app. `FormText` reads only `fieldState.invalid` and
`fieldState.error`, which react-hook-form normalises the same way for every
resolver.

Two shapes are worth knowing:

- **`criteriaMode: 'all'`** on the form makes react-hook-form collect every rule
  that failed rather than stopping at the first, in the error's `types`.
  `Field.Error` renders them all, so this works both through `Form<X>` and in a
  layout wired by hand.
- **An error on an object or array path** — a zod `.refine()` or a yup `.test()`
  declared without a `path` that points at a leaf — lands on that path's
  `error.root` and belongs to no field, so no `FormText` renders it. Give the
  refinement a leaf `path`, or render a `Field.Error` where the group lives.

## `FieldPhoneNumber` → `FormTel`

`FormTel` is `FormText` with an `InputTel` in place of the `Input`, so the
`FieldText` mapping above holds for every prop the two share. What is specific
to the phone field:

| Legacy                        | Here                        | Note                                                                                                    |
| ----------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------- |
| `registerOptions`             | `rules`                     | react-hook-form's rules, without `valueAs*` or `setValueAs` ([Coercion](#coercion-gates-the-migration)) |
| `defaultValue`                | `useForm`'s `defaultValues` | written masked, `(555) 123-4567`                                                                        |
| `placeholder`, `autoFocus`    | `inputProps`                |                                                                                                         |
| `size`                        | `inputProps.size`           | defaults to `md`; `agentero/mono`'s legacy field defaulted to `sm`                                      |
| `type`                        | —                           | `InputTel` owns it: always `tel`                                                                        |
| `displayErrorMessage={false}` | —                           | not in v1, as for `FormText`                                                                            |

**Stored value.** The form holds the masked text, `(555) 123-4567`, as the
legacy field did. A partial number may end in a separator: typing leaves the
one before the next digit (`(555) 123-`), deleting trims it (`(555) 123`).
Schemas that validate the legacy value keep working unchanged.

**What changes.**

- The `+1` prefix is part of `InputTel`. Of the two legacy fields, only
  `producerflow/mono`'s drew it, around its own input; `agentero/mono`'s
  already rendered this `InputTel`. Nothing to do at the call site.
- A value the form writes (`defaultValues`, `reset`, `setValue`) is shown as
  given: the mask only runs on what the user types or pastes. The legacy field
  behaved the same way, so a call site that loads bare digits from the API was
  already showing them unmasked. Those digits look filled in but fail a
  `pattern` rule for the masked format on submit, so mask them before writing.

## `FieldNumber` → `FormNumber`

`FormNumber` is `FormText` with an `InputNumber` in place of the `Input`. What
is specific to the numeric field:

| Legacy                                                          | Here                        | Note                                                                                                    |
| --------------------------------------------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------- |
| `registerOptions`                                               | `rules`                     | react-hook-form's rules, without `valueAs*` or `setValueAs` ([Coercion](#coercion-gates-the-migration)) |
| `defaultValue`                                                  | `useForm`'s `defaultValues` | the legacy prop set the input only, not the form                                                        |
| `thousandSeparator`, `allowLeadingZeros`                        | `inputProps`                | `thousandSeparator` now defaults to `false`, see below                                                  |
| `placeholder`, `autoFocus`, `maxLength`, `onFocus`, `onKeyDown` | `inputProps`                |                                                                                                         |
| `inputClassName` (`producerflow/mono`)                          | `inputProps.className`      |                                                                                                         |
| `size`                                                          | `inputProps.size`           | defaults to `md`; `agentero/mono`'s legacy field defaulted to `sm`                                      |
| `maxValue`                                                      | `inputProps.maxNumber`      | the legacy `max` attribute did nothing on a text input; `maxNumber` blocks the keystroke                |
| `minValue`                                                      | `rules.validate`            | parse the text there; see below                                                                         |
| `type`                                                          | —                           | drop it: `type` no longer picks the keypad (see below); keep `inputProps.type: 'password'` for a PIN    |
| `status` (`producerflow/mono`)                                  | —                           | the field's validation state drives the border                                                          |
| `displayErrorMessage={false}`                                   | —                           | not in v1, as for `FormText`                                                                            |

**Stored value.** The form holds the formatted text, as the legacy field did:
`"1,234"` with a separator, `"001234"` for an identifier, `""` when empty.
Parse it where the number is used. A form that types the path as `number` does
not compile against `FormNumberPath`: type it as a string and parse it in the
resolver or on submit.

With `zodResolver`, the form's values take the schema's input type. Under zod 4
`z.coerce.number()` and `z.preprocess(...)` take `unknown`, which does not
compile either. Declare the field as a string and transform it, so the path
binds and `onSubmit` still receives the number:

```ts
amount: z.string()
	.transform(value => Number(value.replaceAll(',', '')))
	.pipe(z.number().min(100));
```

**What changes.**

- `thousandSeparator` defaults to `false`; the legacy default was `true`. An
  amount field that relied on it passes `inputProps={{ thousandSeparator: true }}`.
  An identifier field (NPN, ZIP code) drops the `thousandSeparator={false}` it
  had to pass.
- With `thousandSeparator` set, leading zeros are dropped. The legacy field
  showed `0,001,234`.
- The keypad is decimal (`inputMode="decimal"`) whatever the `type`.
  `producerflow/mono`'s legacy field showed the phone keypad, through its
  default `type="tel"`; an identifier field that wants digits only passes
  `inputProps.inputMode: 'numeric'`. `agentero/mono` already renders the
  design-system `InputNumber`, so its keypad does not change.
- react-hook-form's `min` and `max` rules read the text as a number. They work
  on `"1234"`, but with `thousandSeparator` set they pass silently on
  `"1,234"`, which reads as `NaN`. Bound such an amount with
  `inputProps.maxNumber` or with a `validate` rule that strips the commas:
  `validate: value => Number(value.replaceAll(',', '')) >= 100 || 'Enter at least 100.'`.
  A plain `Number(value)` is `NaN` on `"1,000"` too.

## `FieldInteger` → `FormInteger`

`FormInteger` is `FormText` with an `InputInteger` in place of the `Input`, so
the `FieldText` mapping above holds for every prop the two share. Unlike the
other text fields it stores a **number**: `1234`, or `null` once the field is
emptied.

| Legacy                                 | Here                        | Note                                                                               |
| -------------------------------------- | --------------------------- | ---------------------------------------------------------------------------------- |
| `registerOptions` with `valueAsNumber` | —                           | drop it: the field already stores a number                                         |
| `registerOptions` with `setValueAs`    | —                           | drop it: an empty field stores `null`; map it in the schema if the form needs more |
| other `registerOptions`                | `rules`                     | `min` and `max` compare the number                                                 |
| `maxValue`                             | `inputProps.maxNumber`      | blocks the keystroke, as the legacy key filter did                                 |
| `minValue`                             | `rules.min`                 | or the schema, with a resolver; drop it when it is `0`                             |
| `defaultValue`                         | `useForm`'s `defaultValues` | a number or `null`                                                                 |
| `placeholder`, `autoFocus`             | `inputProps`                |                                                                                    |
| `size`                                 | `inputProps.size`           | defaults to `md`; `agentero/mono`'s legacy field defaulted to `sm`                 |
| `type`                                 | —                           | drop it: the input is a text field with a digits-only keypad                       |
| `displayErrorMessage={false}`          | —                           | not in v1, as for `FormText`                                                       |

**Stored value.** The path must hold a `number | null` (`FormIntegerPath`):
emptying the field stores `null` even when the form starts it with a number,
so a path typed `number` alone does not compile. A legacy call site that
stored the text (no `valueAsNumber`) changes its type and its schema:
`z.string()` becomes `z.number()`, and the submit stops parsing.
`rules.required` fails on `null` and passes on `0`.

**With a resolver.** react-hook-form ignores `rules` when the form has a
resolver, and every `FieldInteger` form in `agentero/mono` validates through
zod, so the bounds and the required check stay in the schema, which must
handle `null`:

- An optional field takes `.nullable()`, or `.nullish()` if it may also be
  missing. A field that used `setValueAs` to store `undefined`
  (`FieldYearMonth`) now stores `null`, so its `.optional()` becomes
  `.nullish()`.
- A required field gives its own message for the type error, which is what an
  empty field raises: `z.number({ message: 'Enter the loss ratio.' })`. Plain
  `z.number()` shows zod's "expected number, received null".

**What changes.**

- The input is a text field, not `type="number"`: the mouse wheel and the
  arrow keys no longer change the value, and the browser's spinner is gone.
- A minus sign, a decimal point, an exponent and a comma typed are ignored, as
  the legacy key filter did. A pasted number keeps its whole part: `1,234`
  stays `1234`, `1.5` becomes `1`.
- Zeros typed in front go as soon as another digit follows (`007` → `7`).
- `inputProps.thousandSeparator` groups the digits on screen; the form still
  stores the number.

## `FieldPassword` → `FormPassword`

`FormPassword` is `FormText` with an `InputPassword` in place of the `Input`.
What is specific to the password field:

| Legacy                     | Here                      | Note                                                               |
| -------------------------- | ------------------------- | ------------------------------------------------------------------ |
| `autoComplete`             | `inputProps.autoComplete` | now required; see below                                            |
| `autoFocus`, `placeholder` | `inputProps`              |                                                                    |
| `size`                     | `inputProps.size`         | defaults to `md`; `agentero/mono`'s legacy field defaulted to `sm` |
| `type`                     | —                         | the show/hide toggle owns it                                       |

**`autoComplete`.** Required: a `FormPassword` without it does not compile.
Pick the value by what the field holds:

- `current-password` on sign-in, and for the current password in a
  password-change form.
- `new-password` where the user picks a password (sign-up, activation, the new
  password in a change form) and for credentials of another service, such as
  an integration's API key or a carrier login, so the browser does not fill
  the user's own password there. `agentero/mono`'s carrier credentials form
  already does this.

**Stored value.** The text as typed, as before. The show/hide toggle only
changes what the input displays.

**A field that picks its control at runtime.** The carrier credentials forms
in `agentero/mono` render `isHidden ? FieldPassword : FieldText`. The same
switch works here, `isHidden ? FormPassword : FormText`: both take the same
field props, and an `inputProps` with `autoComplete` and without `type` fits
both. That holds for `CarrierCredentialsFormFields`, whose values are a flat
`Record<string, string>`, and for `AgenteroCredentialsStateFields`, whose
values are nested, `Record<string, Record<string, string>>`: a typed form
accepts ``name={`${state}.${name}`}`` there too.

**Password inputs wired by hand.** Besides `FieldPassword`, both monos spread
`register` into a bare `InputPassword` next to their own `Label` and error
message: the sign-in, activation and password-change forms in `agentero/mono`,
and the sign-up `PasswordForm` in `producerflow/mono`. Each of those becomes
one `FormPassword`. The sign-up form shows only the required error under the
field and lists the strength rules in a separate checklist. The checklist can
stay as it is, or the rules move into `rules.validate` with
`criteriaMode: 'all'` and the field lists the ones that failed.

## `FieldSelect` → `FormSelect`

`FormSelect` binds a `Select` the way `FormText` binds an `Input`: same field
props, same layout, the same `required`, `invalid` and error wiring. Its
options are children instead of an array prop.

| Legacy                  | Here                        | Note                                                                         |
| ----------------------- | --------------------------- | ---------------------------------------------------------------------------- |
| `values`                | children                    | one `Select.Item` per option: `{label, value}` becomes `<Select.Item value>` |
| `placeholder`           | `triggerProps.placeholder`  |                                                                              |
| `size`                  | `triggerProps.size`         | defaults to `md`; `agentero/mono`'s legacy field defaulted to `sm`           |
| `onChange`              | `selectProps.onValueChange` | runs after react-hook-form's, with the picked value                          |
| `defaultValue`          | `useForm`'s `defaultValues` | see below                                                                    |
| `help`                  | `description`               | the helper text under the control                                            |
| `description`           | `tooltip`                   | legacy passed it to the label as `info`, an info tooltip                     |
| `getReadonlyValue`      | —                           | the read-only view belongs to dynamic forms, as for `FieldText`              |
| `children` (sub-fields) | —                           | as for `FieldText`                                                           |

**Default value.** `agentero/mono`'s legacy field picked the first option
when the form had no value and the field had no placeholder. `FormSelect`
never picks for the user: an empty value shows the placeholder. A call site
that relied on the first option must put that value in `defaultValues`.

**Stored value.** The picked option's `value`, a string. The legacy field
stringified the form's value before matching it to an option, so a form
holding a number still showed its option; here the path must hold a string
(`FormSelectPath`), and a number in `defaultValues` must become one.

**An option for "none".** Radix keeps `''` for "nothing picked", so an option
cannot have `value=""`. The legacy field worked around it by showing that
option's label as the placeholder. Give the placeholder that text instead,
or use a real value for the option.

**Validation on blur.** The legacy field marked itself touched as soon as its
list opened, so a form validating on blur showed the error before the user
picked. `FormSelect` waits until the focus leaves the select.

**Inside a legacy modal.** `agentero/mono`'s legacy `Modal` is a react-aria
dialog that hides and blocks anything portalled out of it. The legacy field
marked its list with `data-react-aria-top-layer`; pass the same attribute in
`contentProps` while the field renders in one of those modals:

```tsx
<FormSelect name="state" label="State" contentProps={{ 'data-react-aria-top-layer': true }}>
	{stateOptions}
</FormSelect>
```

## `FieldCombobox` → `FormCombobox`

`FormCombobox` binds a `Combobox` the way `FormSelect` binds a `Select`: same
field props, same layout, the same `required`, `invalid` and error wiring.
The options stay an array, since the combobox filters them as the user types.

| Legacy         | Here                        | Note                                                    |
| -------------- | --------------------------- | ------------------------------------------------------- |
| `options`      | `items`                     | the same `{ value, label }` objects                     |
| `placeholder`  | `inputProps.placeholder`    |                                                         |
| `size`         | `inputProps.size`           | defaults to `md`, as the legacy field did               |
| —              | `inputProps.variant`        | defaults to `select`, the chevron the legacy field drew |
| `defaultValue` | `useForm`'s `defaultValues` |                                                         |
| `help`         | `description`               | the helper text under the control                       |
| `label`        | `label`                     | required here: every field is labelled                  |

**Stored value.** The picked item's `value`, a string, and `''` once the
field is cleared, by Escape on a closed list or by the clear button
`inputProps.showClear` adds, as the legacy field stored. So no item's `value` can be `''`. A value no item holds
leaves the input empty.

**The selected row.** The legacy field drew a check icon after the picked
option. The DS combobox draws none: the input already shows the picked label.

## `FieldRadio` → `FormRadioGroup`

`FormRadioGroup` takes the field props `FormText` takes, so the `FieldText`
mapping above holds for every prop the two share: `help` becomes
`description`, `description` becomes `tooltip`, and `nested` and
`displayErrorMessage` go. The options are children. What is specific to the
radio field:

| Legacy                                   | Here                            | Note                                                                              |
| ---------------------------------------- | ------------------------------- | --------------------------------------------------------------------------------- |
| `values` (`{ label, value }[]`)          | `RadioGroup.Item` children      | `<RadioGroup.Item value={value}>{label}</RadioGroup.Item>` for each one           |
| `defaultValue`                           | `useForm`'s `defaultValues`     | as a string; see below                                                            |
| `onGroupChange`, `onChange` (per option) | `radioGroupProps.onValueChange` | runs after react-hook-form's with the picked string; one handler for every option |
| `registerOptions`                        | `rules`                         |                                                                                   |
| layout of the options                    | `radioGroupProps.orientation`   | `vertical` (default) or `horizontal`                                              |
| `aria-labelledby`                        | `label`                         | not in v1: every group is titled, so the question moves into `label`              |
| `children` (nested sub-fields)           | —                               | the dependent sub-fields container is ENG-2170                                    |

**Stored value.** The picked option's `value`, always a string, as the legacy
field already stored it. An option whose legacy `value` was a boolean or a
number now declares it as a string (`value="true"`), and the form's
`defaultValues` holds the same string. A schema reading `true`/`false` parses
it at the edge, as it already had to: the legacy field turned every value into
a string before storing it.

**Empty.** `undefined` or `null` leaves every option unselected, and
`rules.required` fails on it. `''` can be an option's value, for a choice such
as "None", but `rules.required` reads it as empty too: a required group with
that option validates through `rules.validate`. A value no option holds, such
as a boolean left in `defaultValues`, leaves every option unselected and still
passes `rules.required`.

**Change handlers.** The legacy `onGroupChange` and per-option `onChange` ran
before the form stored the value and received the option's own `value`, a
boolean where the option declared one. `radioGroupProps.onValueChange` runs
after react-hook-form's and receives the stored string, so a handler that
tested `!value` compares with `'false'` instead.

**The title.** The legacy field rendered a `<fieldset>`; the title here is a
`<span>` the group points at with `aria-labelledby`, and the description sits
under it, above the options, as Figma lays it out.

## `FieldCheckboxGroup` → `FormCheckboxGroup`

`FormCheckboxGroup` takes the field props `FormText` takes, so the `FieldText`
mapping above holds for every prop the two share. The options are children.
What is specific to the checkbox group field:

| Legacy                           | Here                               | Note                                                                                                                |
| -------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `options` (`{ label, value }[]`) | `CheckboxGroup.Item` children      | `<CheckboxGroup.Item value={value}>{label}</CheckboxGroup.Item>` for each one                                       |
| `disabled` (per option)          | `disabled` on its item             |                                                                                                                     |
| `disabled` (the field)           | `disabled`                         | the legacy field ignored it; here it disables every option                                                          |
| `defaultValue`                   | `useForm`'s `defaultValues`        | a list of strings                                                                                                   |
| `onChange` (per option)          | `checkboxGroupProps.onValueChange` | the legacy field declared it but never called it; this one runs after react-hook-form's with the whole checked list |
| `hasSelectAll`                   | —                                  | not in v1: no consumer uses it                                                                                      |
| `maxItemsToScroll`               | —                                  | not in v1: no form group has more than the 15 options the legacy list scrolled past                                 |
| `aria-labelledby`                | `label`                            | every group is titled                                                                                               |
| `children` (nested sub-fields)   | —                                  | the children are the options; the dependent sub-fields container is ENG-2170                                        |

**Stored value.** The checked options' `value`s, in the order they were
checked, as the legacy field stored them. An empty value (`undefined`, `null`)
leaves every option unchecked and becomes a list on the first check.

**Required.** `rules.required` fails on an empty list, so it validates "check
at least one". Pass `required` too, for the asterisk on the title: a group of
checkboxes has no required state to announce.

**The title.** As in `FormRadioGroup`: a `<span>` the group points at with
`aria-labelledby`, with the description under it and the error under the
options.

## `FieldDate` → `FormDate`

`FormDate` binds an `InputDate` the way `FormText` binds an `Input`: same field
props, same layout, the same `required`, `invalid` and error wiring. Like the
legacy field it is typed into, month, day and year, with no calendar.

| Legacy                  | Here                        | Note                                                     |
| ----------------------- | --------------------------- | -------------------------------------------------------- |
| `size`                  | `inputProps.size`           | defaults to `md`, as the legacy date input did           |
| `defaultValue`          | `useForm`'s `defaultValues` | as `YYYY-MM-DD`, see below                               |
| `help`                  | `description`               | the helper text under the control                        |
| `description`           | `tooltip`                   | legacy passed it to the label as `info`, an info tooltip |
| `children` (sub-fields) | —                           | as for `FieldText`                                       |

**Stored value.** `YYYY-MM-DD`, and `''` while the date is unfinished. The
legacy field in `agentero/mono` stored `MM/DD/YYYY` and also read a proto
`Date` from the form; here the path must hold a string in `YYYY-MM-DD`
(`FormDatePath`). Convert at the form's edges: the values going into
`defaultValues` or `reset`, and the ones `onSubmit` sends on. A value in any
other format leaves the segments empty.

**Unfinished dates.** The legacy field kept the last full date in the form
while a segment was cleared, so a form could submit a date the field no
longer showed. `FormDate` stores `''` as soon as a segment is empty or the
day does not exist in that month (February 30th), so `rules.required` fails
on it.

**The year while it is typed.** The year is a date from its first digit, so
typing `2027` stores `0002-…`, `0020-…` and `0202-…` on the way, as the legacy
field did. A rule that compares dates should run on blur or on submit, not on
every change.
