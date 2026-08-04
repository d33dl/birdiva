import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { FolderNavItem } from '@/components/ui/FolderNavItem'

const meta: Meta<typeof FolderNavItem> = {
    title: 'Design System/FolderNavItem',
    component: FolderNavItem,
    parameters: { layout: 'centered' },
    decorators: [(Story) => <div style={{ fontFamily: '"Google Sans Flex", sans-serif', background: '#f9f8ff', padding: 16 }}><Story /></div>],
}
export default meta
type Story = StoryObj<typeof FolderNavItem>

export const MainInactive: Story = { args: { label: 'Company folder', icon: 'work', collapsed: true } }
export const MainExpanded: Story = { args: { label: 'Company folder', icon: 'work', collapsed: false } }
export const MainActive: Story = { args: { label: 'Company folder', icon: 'work', active: true, collapsed: false } }
export const MainLeafInactive: Story = { args: { label: 'Leads', icon: 'group', hasChildren: false } }
export const MainLeafActive: Story = { args: { label: 'Leads', icon: 'group', hasChildren: false, active: true } }
export const Subfolder: Story = { args: { label: 'Subfolder', icon: 'work', depth: 1, collapsed: true } }
export const SubfolderActive: Story = { args: { label: 'Subfolder', icon: 'work', depth: 1, active: true, collapsed: false } }
export const FileItem: Story = { args: { label: 'Industries', isFile: true, depth: 1 } }

export const AllVariants: Story = {
    render: () => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif', background: '#f9f8ff', padding: 16, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <FolderNavItem label="Company folder" icon="work" collapsed />
            <FolderNavItem label="Company folder" icon="work" active collapsed={false} />
            <FolderNavItem label="Leads" icon="group" hasChildren={false} />
            <FolderNavItem label="Leads" icon="group" hasChildren={false} active />
            <FolderNavItem label="Target" icon="my_location" depth={1} collapsed />
            <FolderNavItem label="Target" icon="my_location" depth={1} active collapsed={false} />
            <FolderNavItem label="Industries" isFile depth={1} />
            <FolderNavItem label="ICP" isFile depth={1} />
            <FolderNavItem label="Messaging Sequences" icon="mail" depth={1} collapsed />
        </div>
    ),
    parameters: { controls: { disable: true } },
}
