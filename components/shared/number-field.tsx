import { formatLocalizedNumber } from '@/lib/utils';

export default function NumberField({
  id,
  label,
  placeholder,
  value,
  onChange,
}: {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className='flex flex-col gap-1' htmlFor={id}>
      <span className='hidden text-[13px] font-medium text-navy'>{label}</span>
      <input
        id={id}
        inputMode='numeric'
        value={formatLocalizedNumber(value)}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete='off'
        className='input'
      />
    </label>
  );
}
