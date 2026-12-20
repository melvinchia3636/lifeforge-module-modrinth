import { SidebarDivider } from '@lifeforge/ui'

import GeneralSection from '@/components/sidebarSections/GeneralSection'
import VersionsSection from '@/components/sidebarSections/VersionsSection'

type SidebarSection = [
  key: string,
  Component: 'general' | 'version' | React.FC,
  hasNegation?: boolean
]

export default function constructSidebar(
  sections: SidebarSection[],
  icons: Record<string, Record<string, string>>,
  filters: Record<string, any>
) {
  return sections.map(([key, Component, hasNegation], idx) => (
    <>
      {(() => {
        if (Component === 'general') {
          return (
            <GeneralSection
              key={key}
              hasNegation={hasNegation}
              icons={icons[key] ?? {}}
              name={key}
              selectedItem={filters[key]}
              updateFilter={filters.updateFilter}
            />
          )
        } else if (Component === 'version') {
          return (
            <VersionsSection
              key={key}
              selectedVersion={filters.version}
              updateFilter={filters.updateFilter}
            />
          )
        } else {
          return <Component key={key} />
        }
      })()}
      {idx < sections.length - 1 && <SidebarDivider />}
    </>
  ))
}
