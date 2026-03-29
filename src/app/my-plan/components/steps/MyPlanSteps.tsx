export default function MyPlanSteps () {
    return (
        <section className='my-8' aria-label="Steps to create your own custome plan">
            <h2 className='text-2xl font-medium mb-2 text-gray-900 dark:text-gray-300'>
                Access Measures
            </h2>
            <p className= 'text-lg text-gray-900 dark:text-gray-300 mb-1'>
                Three easy steps to create your own customized Access Plan - 
                ready for Board approval, a staff meeting, or the next grant application.
            </p>

            {/* Steps to create plan */}
            <div className='px-4'>
                {/* STEP 1 */}
                <div 
                    className='flex items-center mb-1.5' 
                    aria-label="Step 1. Filter he list by Community (who), Cost (how much) or, Timeline (how long)."
                >
                    <p className=' text-gray-900 dark:text-gray-300 border-r-2 text-center text-2xl align-baseline font-medium md:w-24 pr-2'>
                        Step 1 
                    </p>
                    <p className='font-light text-gray-850/80 dark:text-gray-400/80  px-6 py-2'>
                    <strong className='font-bold text-gray-900 dark:text-gray-300'>
                        Filter
                    </strong> the list by Community (who),
                    <strong className='font-bold text-gray-900 dark:text-gray-300 ml-1'>
                        Cost
                    </strong> (how much) or 
                    <strong className='font-bold text-gray-900 dark:text-gray-300 ml-1'>
                        Timeline
                    </strong> (how long). 
                    </p>
                </div>

                {/* STEP 2 */}
                <div 
                    className='flex items-center mb-1.5'
                    aria-label="Step 2. Clicking the Add to Plan button on any measures that you would like to implement."
                >
                    <p className=' text-gray-900 dark:text-gray-300 border-r-2 text-center text-2xl align-baseline font-medium md:w-24 pr-2'>
                    Step 2 
                    </p>
                    <p className='font-light text-gray-850/80 dark:text-gray-400/80 px-6 py-2'>
                    Clicking the
                    <strong className='font-bold text-gray-900 dark:text-gray-300 ml-1'>
                        ADD (+) button
                    </strong> on any measures that you would like to implement.
                    </p>
                </div>
                
                {/* STEP 3 */}
                <div 
                    className='flex items-center mb-1.5'
                    aria-label="Step 3. Clicking the Add to Plan button on any measures that you would like to implement."
                >
                    <strong className=' text-gray-900 dark:text-gray-300 border-r-2 text-center text-2xl align-baseline font-medium w-24 pr-2'>
                    Step 3
                    </strong>
                    <p className='font-light text-gray-850/80 dark:text-gray-400/80 px-6 py-2'>
                        <strong className='font-bold text-gray-900 dark:text-gray-300'>
                            Filter
                        </strong> the list by Community (who),
                        <strong className='font-bold text-gray-900 dark:text-gray-300 ml-1'>
                            Cost
                        </strong> (how much) or 
                        <strong className='font-bold text-gray-900 dark:text-gray-300 ml-1'>
                            Timeline
                        </strong> (how long). 
                    </p>
                </div>
            </div>
            
            
        </section>
    );
}