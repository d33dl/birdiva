import { Icon } from './Icon'

export interface Step {
    key: string
    label: string
}

export type StepOrientation = 'horizontal' | 'vertical'

export interface StepIndicatorProps {
    steps: Step[]
    /** Key of the step currently in progress. */
    currentKey: string
    orientation?: StepOrientation
    /** Numbers each step instead of showing a dot. Vertical only. */
    numbered?: boolean
}

/** Progress through a linear flow, inline or as a sidebar rail. */
export function StepIndicator({
    steps,
    currentKey,
    orientation = 'horizontal',
    numbered = false,
}: StepIndicatorProps) {
    const currentIndex = steps.findIndex((s) => s.key === currentKey)

    return (
        <ol className={`ui-steps ui-steps--${orientation}`} aria-label="Progress">
            {steps.map((step, i) => {
                const state = i < currentIndex ? 'done' : i === currentIndex ? 'current' : 'todo'
                return (
                    <li key={step.key} className="ui-step" data-state={state}>
                        {numbered && orientation === 'vertical' ? (
                            <span className="ui-step-num" aria-hidden="true">
                                {state === 'done' ? <Icon name="check" size={14} /> : i + 1}
                            </span>
                        ) : (
                            <span className="ui-step-dot" aria-hidden="true" />
                        )}
                        <span className="ui-step-label">{step.label}</span>
                    </li>
                )
            })}
        </ol>
    )
}
