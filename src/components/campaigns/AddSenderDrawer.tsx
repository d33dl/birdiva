'use client'

import { useEffect, useRef, useState } from 'react'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Drawer } from '@/components/ui/Drawer'
import { HealthBadge } from '@/components/ui/HealthBadge'
import { Input } from '@/components/ui/Input'
import { Note } from '@/components/ui/Note'
import { StageList } from '@/components/ui/StageList'
import { useCampaigns } from '@/lib/campaigns/store'
import { useCustomerSession } from '@/lib/campaigns/useCampaignViews'
import type { Sender } from '@/lib/campaigns/types'

const STAGES = [
    { key: 'session', label: 'Opening a secure session' },
    { key: 'verify', label: 'Verifying your profile' },
    { key: 'health', label: 'Checking account health' },
    { key: 'limits', label: 'Applying safe sending limits' },
]
const STAGE_MS = 750

const PROFILE_URL = /(^|\/\/|www\.)linkedin\.com\/in\/[\w-]{3,}/i

function initialsOf(name: string) {
    return name.split(/\s+/).filter(Boolean).map((w) => w[0]).join('').slice(0, 2).toUpperCase()
}

/**
 * Mock LinkedIn connection. In production the profile is connected through
 * GetSales, which does the sending; nothing here leaves the browser.
 */
export function AddSenderDrawer({ open, onClose, onConnected }: {
    open: boolean
    onClose: () => void
    onConnected?: (sender: Sender) => void
}) {
    const session = useCustomerSession()
    const connectSender = useCampaigns((s) => s.connectSender)
    const dailyLimit = useCampaigns((s) => s.schedule.dailyLimit)

    const [step, setStep] = useState<'form' | 'connecting' | 'done'>('form')
    const [name, setName] = useState(session.user?.name ?? '')
    const [url, setUrl] = useState('')
    const [touched, setTouched] = useState(false)
    const [stage, setStage] = useState(0)
    const [connected, setConnected] = useState<Sender | null>(null)
    const timer = useRef<number | null>(null)

    // Fresh form each time the drawer opens (state adjusted during render, not in an effect).
    const [wasOpen, setWasOpen] = useState(open)
    if (open !== wasOpen) {
        setWasOpen(open)
        if (open) {
            setStep('form')
            setName(session.user?.name ?? '')
            setUrl('')
            setTouched(false)
            setStage(0)
            setConnected(null)
        }
    }

    useEffect(() => () => {
        if (timer.current) window.clearInterval(timer.current)
    }, [])

    const urlValid = PROFILE_URL.test(url.trim())
    const nameValid = name.trim().length > 1

    function connect() {
        setTouched(true)
        if (!urlValid || !nameValid) return
        setStep('connecting')
        setStage(0)
        let i = 0
        timer.current = window.setInterval(() => {
            i += 1
            if (i < STAGES.length) {
                setStage(i)
                return
            }
            if (timer.current) window.clearInterval(timer.current)
            timer.current = null
            const sender = connectSender({
                name: name.trim(),
                initials: initialsOf(name),
                headline: `Founder at ${session.companyName}`,
                profileUrl: url.trim().replace(/^(?!https?:\/\/)/, 'https://'),
                health: 'healthy',
            })
            setConnected(sender)
            setStep('done')
            onConnected?.(sender)
        }, STAGE_MS)
    }

    function close() {
        // Leaving mid-connection cancels it; nothing is saved until the last stage.
        if (timer.current) window.clearInterval(timer.current)
        timer.current = null
        onClose()
    }

    return (
        <Drawer open={open} onClose={close} title="Add a LinkedIn sender">
            {step === 'form' && (
                <form
                    className="cmp-drawer-body"
                    noValidate
                    onSubmit={(e) => {
                        e.preventDefault()
                        connect()
                    }}
                >
                    <p className="cmp-muted">
                        Campaigns send connection requests and messages from your own LinkedIn profile. Birdiva never posts or
                        changes anything on your profile.
                    </p>
                    <Input
                        label="Full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        state={touched && !nameValid ? 'error' : 'default'}
                        hint={touched && !nameValid ? 'Enter the name on the profile.' : undefined}
                        autoComplete="name"
                    />
                    <Input
                        label="LinkedIn profile URL"
                        placeholder="linkedin.com/in/your-name"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        state={touched && !urlValid ? 'error' : 'default'}
                        hint={
                            touched && !urlValid
                                ? 'Paste the link from your profile, like linkedin.com/in/your-name.'
                                : 'Open your profile on LinkedIn and copy the address.'
                        }
                        inputMode="url"
                        autoComplete="url"
                    />
                    <Note tone="info">
                        {`New senders start at ${dailyLimit} connection requests a day, which keeps a fresh account well inside LinkedIn's limits.`}
                    </Note>
                    <div className="cmp-drawer-actions">
                        <Button type="submit" variant="primary">Connect profile</Button>
                        <Button type="button" variant="secondary" onClick={close}>Cancel</Button>
                    </div>
                </form>
            )}

            {step === 'connecting' && (
                <div className="cmp-drawer-body" aria-live="polite">
                    <p className="cmp-muted">Connecting {name.trim()}…</p>
                    <StageList stages={STAGES} activeIndex={stage} />
                </div>
            )}

            {step === 'done' && connected && (
                <div className="cmp-drawer-body">
                    <Card padding="sm" style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                        <Avatar type="client" initials={connected.initials} size="md" alt="" />
                        <div className="cmp-sender-copy">
                            <span className="cmp-sender-name">{connected.name}</span>
                            <span className="cmp-muted">{connected.headline}</span>
                        </div>
                        <HealthBadge status={connected.health} />
                    </Card>
                    <Note tone="success" live>
                        Connected. Your campaigns can send from this profile now.
                    </Note>
                    <div className="cmp-drawer-actions">
                        <Button variant="primary" onClick={close}>Done</Button>
                    </div>
                </div>
            )}
        </Drawer>
    )
}
