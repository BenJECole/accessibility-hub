import { WixMyPlanItem } from '@/types/wix';

/**
 * Props for the PlanCard component
 */
interface PlanCardProps {
  /** The plan data to display */
  plan: WixMyPlanItem;
  /** Whether this plan is currently selected */
  isSelected?: boolean;
  /** Callback function when the plan selection button is clicked */
  onSelect?: (plan: WixMyPlanItem) => void;
}

/**
 * PlanCard Component
 *
 * Displays a single accessibility plan with its details in a card format.
 * Shows plan title, duration, cost, description, and community tags.
 * Includes an expandable details section and selection functionality.
 * Visual styling changes based on selection state.
 *
 * @param {PlanCardProps} props - Component props
 * @returns {JSX.Element} The rendered plan card
 *
 * @example
 * ```tsx
 * <PlanCard
 *   plan={planData}
 *   isSelected={true}
 *   onSelect={handlePlanSelect}
 * />
 * ```
 */
export default function PlanCard({
  plan,
  isSelected,
  onSelect,
}: PlanCardProps) {
  return (
    <div
      className={`mb-8 flex break-inside-avoid flex-col justify-between rounded-sm bg-[#d4e9f2] px-6 py-8 dark:bg-[#172627] ${isSelected ? 'ring-2 ring-[#86CAEF]' : ''}`}
      tabIndex={0}
      aria-label={plan.title}
    >
      <div className="h-35">
        <h2 className="text-xl font-bold md:text-2xl dark:text-white">
          {plan.title}
        </h2>
        <div className="mt-2 mb-3 flex justify-between">
          <p className="text-md rounded-lg bg-gray-500/35 px-3 py-1.5 font-bold">
            {plan.duration}
          </p>
          <p
            className="text-md rounded-lg bg-gray-500/35 px-3 py-1.5 font-bold"
            aria-label={plan.cost.label}
          >
            {plan.cost.tag.toLowerCase() === 'free' ? 'Free' : plan.cost.amount}
          </p>
        </div>
      </div>

      <div>
        <details>
          <summary className="cursor-pointer text-sm font-medium text-gray-700 dark:text-gray-300">
            More Details
          </summary>
          <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            {plan.body}
            {plan.community && plan.community.length > 0 && (
              <div
                className="mt-4 flex flex-wrap gap-1.5"
                aria-label="Communities."
              >
                {plan.community.map((c, index) => (
                  <p
                    key={index}
                    className="rounded-lg bg-gray-500/35 px-3 py-1.5 text-xs"
                  >
                    {c}
                  </p>
                ))}
              </div>
            )}
          </div>
        </details>
      </div>

      <div className="mt-3 flex items-center justify-end border-t-2 border-gray-500/50 pt-3">
        <button
          className="rounded-md bg-[#86CAEF] p-2 text-sm font-light transition-opacity hover:opacity-90 focus:ring-2 focus:ring-[#86CAEF] focus:ring-offset-2 focus:outline-none md:text-[0.9em] dark:bg-[#45464f] dark:focus:ring-[#35363f]"
          onClick={() => onSelect?.(plan)}
        >
          {isSelected ? 'Remove from' : 'Add to'} Plan
        </button>
      </div>
    </div>
  );
}
