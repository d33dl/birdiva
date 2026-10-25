import { Icon } from './Icon'

export interface Stage {
    key: string
    label: string
}

export interface StageListProps {
    stages: Stage[]
    /** Index of the stage currently running; earlier stages render as complete. */
    activeIndex: number
}

/** Vertical checklist of work in progress — complete, running, pending. */
export function StageList({ stages, activeIndex }: StageListProps) {
    return (
        <ol className="ui-stages">
            {stages.map((stage, i) => {
                const state = i < activeIndex ? 'done' : i === activeIndex ? 'active' : 'todo'
                return (
                    <li key={stage.key} className="ui-stage" data-state={state}>
                        <span className="ui-stage-icon" aria-hidden="true">
                            {state === 'done' ? (
                                <Icon name="check_circle" size={20} />
                            ) : state === 'active' ? (
                                <span className="ui-spinner" />
                            ) : (
                                <span className="ui-stage-dot" />
                            )}
                        </span>
                        <span className="ui-stage-label">{stage.label}</span>
                    </li>
                )
            })}
        </ol>
    )
}
