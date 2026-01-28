"use client"
import React from "react"
import { Resources, ResourceType } from "@/types/resource"


type ResourceProps = {
    resources: Resources
    isShowAll: boolean
}

const ResourceUi: React.FC<ResourceProps> = ({ resources, isShowAll = false }: ResourceProps) => {
    return (
        <div>
            <ul className="flex flex-wrap gap-2">
                {Array.from(resources.entries()).map(([resource, value]: [ResourceType, number]) => {
                    if (value === 0 && !isShowAll) {
                        return null
                    }
                    return (
                        <li key={resource.id} className="flex items-center gap-2">
                            {resource.name}: {value}
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}

export default ResourceUi
