/**
 * Props for the Filter component
 */
interface FilterProps {
  /** The title displayed above the filter options */
  title: string;
  /** Array of filter option values to display as buttons */
  items: string[];
  /** Callback function triggered when a filter option is clicked */
  onCheck: (value: string) => void;
  /** Array of currently selected filter values */
  selectedItems: string[];
}

/**
 * Filter Component
 *
 * Displays a set of filterable options as clickable buttons.
 * Used to filter plans by cost, community, or duration.
 * Selected items are visually distinguished with different styling.
 *
 * @param {FilterProps} props - Component props
 * @returns {JSX.Element} The rendered filter component
 *
 * @example
 * ```tsx
 * <Filter
 *   title="Cost"
 *   items={['Free', 'Paid']}
 *   onCheck={handleFilterClick}
 *   selectedItems={['Free']}
 * />
 * ```
 */
export default function Filter({
  title,
  items,
  onCheck,
  selectedItems,
}: FilterProps) {
  return (
    <div className="flex flex-col">
      <p className="text-xl">{title}</p>
      <div className="mt-2 flex flex-wrap gap-3">
        {items.map((item) => (
          <button
            className={`cursor-pointer rounded-sm p-1.5 ${selectedItems.includes(item) ? 'bg-blue-500 text-white' : 'bg-gray-500/35'}`}
            role="button"
            onClick={() => onCheck(item)}
            key={item.toLowerCase()}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
