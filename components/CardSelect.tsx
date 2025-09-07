import styles from './CardSelect.module.css';

type CardSelectProps = {
  options: string[];
  isMultiSelect?: boolean;
} & (
  | {
      isMultiSelect?: false;
      selectedValue: string;
      onChange: (value: string) => void;
    }
  | {
      isMultiSelect: true;
      selectedValues: string[];
      onChange: (values: string[]) => void;
    }
);

export default function CardSelect(props: CardSelectProps) {
  const { options } = props;

  const handleSelect = (option: string) => {
    if (props.isMultiSelect) {
      const newSelectedValues = props.selectedValues.includes(option)
        ? props.selectedValues.filter((item) => item !== option)
        : [...props.selectedValues, option];
      props.onChange(newSelectedValues);
    } else {
      props.onChange(option);
    }
  };

  const isSelected = (option: string) => {
    if (props.isMultiSelect) {
      return props.selectedValues.includes(option);
    }
    return props.selectedValue === option;
  };

  return (
    <div className={styles.cardContainer}>
      {options.map((option) => (
        <div
          key={option}
          className={`${styles.card} ${isSelected(option) ? styles.selected : ''}`}
          onClick={() => handleSelect(option)}
        >
          {option}
        </div>
      ))}
    </div>
  );
}
