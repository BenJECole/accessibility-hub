import { WixGlossaryItem } from '@/types/wix';

interface GlossaryCardProps {
  glossaryItem: WixGlossaryItem;
}

export default function GlossaryCard({ glossaryItem }: GlossaryCardProps) {
  return (
    <>
      <article className="mb-8 flex break-inside-avoid flex-col rounded-sm bg-[#d4e9f2] px-6 pt-8 pb-5 dark:bg-[#172627]">
        <dl>
          <dt>
            <h2 className="mb-4 text-xl font-medium md:text-2xl dark:text-white">
              {glossaryItem.name}
            </h2>
          </dt>
          <dd>
            <p className="mb-2.5 flex-1 text-[1em] font-light md:text-[0.9em] dark:text-[#979797]">
              {glossaryItem.definition}
            </p>
          </dd>
        </dl>
      </article>
    </>
  );
}
