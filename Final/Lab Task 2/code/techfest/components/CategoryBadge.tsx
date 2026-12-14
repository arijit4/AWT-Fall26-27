export interface Badge {
    name: string,
    color: string
}

export function CategoryBadge(badge: Badge) {
    return (
        badge.name === "Coding" ?
            <p className={`p-2 rounded-sm bg-blue-100 text-blue-800`}>{badge.name}</p>
            : badge.name === "Workshop" ?
                <p className={`p-2 rounded-sm bg-green-100 text-green-800`}>{badge.name}</p>
                : badge.name === "Showcase" ?
                    <p className={`p-2 rounded-sm bg-yellow-100 text-yellow-800`}>{badge.name}</p>
                    : <p className={`p-2 rounded-sm bg-gray-100 text-gray-800`}>{badge.name}</p>
    );
}