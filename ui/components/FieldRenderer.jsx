import React from 'react';
import TextField from './fields/TextField.jsx';
import TextareaField from './fields/TextareaField.jsx';
import NumberField from './fields/NumberField.jsx';
import ToggleField from './fields/ToggleField.jsx';
import SelectField from './fields/SelectField.jsx';
import DateField from './fields/DateField.jsx';
import ImageField from './fields/ImageField.jsx';
import SlugField from './fields/SlugField.jsx';
import GroupField from './fields/GroupField.jsx';
import RepeaterField from './fields/RepeaterField.jsx';
import RichTextField from './fields/RichTextField.jsx';
import GalleryField from './fields/GalleryField.jsx';
import MultiselectField from './fields/MultiselectField.jsx';
import UrlField from './fields/UrlField.jsx';
import EmailField from './fields/EmailField.jsx';

const FIELD_COMPONENTS = {
  text: TextField,
  textarea: TextareaField,
  number: NumberField,
  toggle: ToggleField,
  select: SelectField,
  date: DateField,
  image: ImageField,
  slug: SlugField,
  group: GroupField,
  repeater: RepeaterField,
  richtext: RichTextField,
  gallery: GalleryField,
  multiselect: MultiselectField,
  url: UrlField,
  email: EmailField,
};

export default function FieldRenderer({ field, value, formData, onChange }) {
  const Component = FIELD_COMPONENTS[field.type];
  if (!Component) {
    return (
      <div className="text-sm text-red-400">
        Unknown field type: {field.type} ({field.name})
      </div>
    );
  }

  return <Component field={field} value={value} formData={formData} onChange={onChange} />;
}
