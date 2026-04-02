import { DatePicker } from 'rsuite';

interface DateFilterProps {
  value: Date;
  onChange: (value: Date) => void;
}

export function DateFilter({ value, onChange }: DateFilterProps) {
  return (
    <DatePicker
      oneTap
      format="dd/MM/yyyy"
      value={value}
      onChange={(nextValue) => {
        if (nextValue) {
          onChange(nextValue);
        }
      }}
      cleanable={false}
    />
  );
}
