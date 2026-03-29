'use client';
import { WixMyPlanItem } from '@/types/wix';
import PlanCard from '../card/PlanCard';
import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { useDebouncedCallback } from 'use-debounce';
import Filter from '../filter/Filter';
import PdfModal from '../PDFModal/PdfModal';

/**
 * Props for the MyPlanContent component
 */
interface MyPlanListProps {
  /** Array of plan items to display and filter */
  plans: WixMyPlanItem[];
}

/**
 * MyPlanContent Component
 *
 * Main content component for the My Plan page. Manages the display and filtering
 * of accessibility plans. Provides search functionality, multi-criteria filtering,
 * and plan selection features. Maintains state for selected filters and plans.
 *
 * Features:
 * - Debounced search with URL parameter sync
 * - Multi-criteria filtering (cost, community, duration) with AND logic
 * - Plan selection and "My Plan" summary section
 * - Responsive masonry layout for plan cards
 *
 * @param {MyPlanListProps} props - Component props
 * @returns {JSX.Element} The rendered content section with plans and filters
 *
 * @example
 * ```tsx
 * <MyPlanContent plans={plansData} />
 * ```
 */
export default function MyPlanContent({ plans }: MyPlanListProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();
  const [showFilter, setShowFilter] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [selectedPlans, setSelectedPlans] = useState<WixMyPlanItem[]>([]);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);

  /**
   * Handles filter selection/deselection
   * Adds or removes a filter value from the selected filters array
   *
   * @param {string} value - The filter value to toggle
   */
  const handleCheck = (value: string) => {
    if (!selectedFilters.includes(value)) {
      setSelectedFilters([...selectedFilters, value]);
    } else {
      setSelectedFilters(selectedFilters.filter((item) => item !== value));
    }
  };

  /**
   * Handles plan selection/deselection for My Plan section
   * Adds or removes a plan from the selected plans array
   *
   * @param {WixMyPlanItem} plan - The plan to toggle
   */
  const handlePlanSelect = (plan: WixMyPlanItem) => {
    if (!selectedPlans.includes(plan)) {
      setSelectedPlans([...selectedPlans, plan]);

    } else {
      setSelectedPlans(selectedPlans.filter((p) => p._id !== plan._id));
    }
  };

  /**
   * Memoized array of unique community values across all plans
   * Sorted alphabetically
   */
  const communities = useMemo(
    () => [...new Set(plans.flatMap((p) => p.community || []))].sort(),
    [plans]
  );

  /**
   * Memoized array of unique duration values across all plans
   * Sorted alphabetically
   */
  const durations = useMemo(
    () => [...new Set(plans.map((p) => p.duration).filter(Boolean))].sort(),
    [plans]
  );

  /**
   * Memoized array of unique cost tag values across all plans
   * Sorted alphabetically
   */
  const costTags = useMemo(
    () => [...new Set(plans.map((p) => p.cost.tag).filter(Boolean))].sort(),
    [plans]
  );

  /**
   * Memoized filtered plans array
   * Applies search query and selected filters with AND logic
   * Search uses case-insensitive startsWith matching on plan titles
   */
  const filteredPlans = useMemo(() => {
    let p = [...plans];
    const q = searchParams.get('query')?.toString();
    if (q && q.length > 0) {
      p = p.filter((e) => e.title.toLowerCase().startsWith(q.toLowerCase()));
    }

    if (selectedFilters.length > 0) {
      p = p.filter((plan) => {
        const planTags = [
          ...(plan.community || []).map((c) => c.toLowerCase())
        ].filter(Boolean);
        return selectedFilters.every((filter: string) =>
          planTags.includes(filter.toLowerCase())
        ) || selectedFilters.includes(plan.duration) || selectedFilters.includes(plan.cost.tag);
      });
    }

    return p;
  }, [searchParams, plans, selectedFilters]);

  /**
   * Debounced search handler
   * Updates URL search parameters with 350ms delay
   * Maintains scroll position during navigation
   *
   * @param {string} query - The search query string
   */
  const handleSearch = useDebouncedCallback((query: string) => {
    const params = new URLSearchParams(searchParams);
    if (query) {
      params.set('query', query);
    } else {
      params.delete('query');
    }
    replace(`${pathname}?${params.toString()}`, { scroll: false });
  }, 350);

  const handlePlanSave = () => {
    setIsPdfModalOpen(true);
  };
  return (
    <>
      <div className="relative mt-3 flex flex-1 shrink-0 gap-4">
        <input
          className="peer text-md block flex-1 rounded-md border border-gray-500 py-2.25 pl-4 placeholder:text-gray-500 focus:outline-1"
          placeholder={'Search plans'}
          onChange={(e) => handleSearch(e.target.value)}
          defaultValue={searchParams.get('query')?.toString()}
        />
        <button
          className="w-40 bg-[#86CAEF] px-4 py-2.25 text-sm dark:bg-[#45464f]"
          aria-label={
            'Show Filter Button. ' + (showFilter ? 'Expanded' : 'Hidden')
          }
          onClick={() => setShowFilter(!showFilter)}
        >
          {!showFilter ? 'Show' : 'Hide'} Filters
        </button>
      </div>

      {showFilter && (
        <div className="py-4">
          <h3 className="mb-4 text-2xl">Filters</h3>

          <div className="flex-between flex flex-col flex-wrap gap-6 md:flex-row md:flex-nowrap">
            <Filter
              title="Cost"
              items={costTags}
              onCheck={handleCheck}
              selectedItems={selectedFilters}
            ></Filter>

            <Filter
              title="Community"
              items={communities}
              onCheck={handleCheck}
              selectedItems={selectedFilters}
            ></Filter>

            <Filter
              title="Duration"
              items={durations}
              onCheck={handleCheck}
              selectedItems={selectedFilters}
            ></Filter>
          </div>
        </div>
      )}

      {selectedPlans.length > 0 && (
        <div className="mt-8 mb-8 rounded-sm bg-[#d4e9f2] px-6 py-8 dark:bg-[#172627]">
          <h2 className="mb-4 text-xl font-bold md:text-2xl dark:text-white">
            My Plan
          </h2>
          <ul role="list" aria-live="polite" className="list-disc pl-5 text-gray-700 dark:text-gray-300">
            {selectedPlans.map((plan) => (
              <li key={plan._id} className="mb-2">
                {plan.title}
              </li>
            ))}
          </ul>
          <button 
          onClick={() => handlePlanSave()}
          className="mt-4 rounded-md bg-[#86CAEF] px-4 py-2 text-sm font-light transition-opacity hover:opacity-90 focus:ring-2 focus:ring-[#86CAEF] focus:ring-offset-2 focus:outline-none dark:bg-[#45464f]">
            Save My Plan
          </button>
          <PdfModal isOpen={isPdfModalOpen} onClose={() => setIsPdfModalOpen(false)} pdffile={selectedPlans}>

          </PdfModal>
        </div>
      )}

      {filteredPlans.length > 0 ? (
        <div className="mt-12 columns-1 gap-8 md:columns-2 lg:columns-3 2xl:columns-4">
          {filteredPlans.map((plan) => (
            <PlanCard
              key={plan._id}
              plan={plan}
              isSelected={selectedPlans.includes(plan)}
              onSelect={handlePlanSelect}
            />
          ))}
        </div>
      ) : (
        <h2 className="mx-auto py-10 text-center text-xl">
          {searchParams.get('query')?.toString()
            ? `No results found for "${searchParams.get('query')?.toString()}"`
            : 'No Plans Found'}
        </h2>
      )}
    </>
  );
}

