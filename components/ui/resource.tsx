"use client"
import React from "react"
import { Resources, ResourceType } from "@/types/resource"


type ResourceProps = {
    resources: Resources
}

const ResourceUi: React.FC<ResourceProps> = ({ resources }) => {
    return (
        <div>
            <ul>
                {Array.from(resources.entries()).map(([resource, value]: [ResourceType, number]) => (
                    <li key={resource.id}>{resource.name}: {value}</li>
                ))}
            </ul>
        </div>
    )
}

export default ResourceUi
