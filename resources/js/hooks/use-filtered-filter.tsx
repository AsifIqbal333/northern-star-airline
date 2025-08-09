import { useMemo } from 'react';

type Primitive = string | number | boolean | null;
type NestedValue = Primitive | { [key: string]: NestedValue } | NestedValue[];

function flattenValues(value: NestedValue): string[] {
    const values: string[] = [];

    if (typeof value === 'string' || typeof value === 'number') {
        values.push(String(value));
    } else if (Array.isArray(value)) {
        for (const item of value) {
            values.push(...flattenValues(item));
        }
    } else if (value && typeof value === 'object') {
        for (const key in value) {
            values.push(...flattenValues(value[key]));
        }
    }

    return values;
}

export function useFilteredSearch<T>(data: T[], search1: string, search2?: string): T[] {
    const search1Lower = search1?.toLowerCase().trim() || '';
    const search2Lower = search2?.toLowerCase().trim() || '';

    return useMemo(() => {
        if (!search1Lower && !search2Lower) return data;

        return data.filter((item) => {
            const flattened = flattenValues(item as NestedValue);

            const matchSearch1 = search1Lower ? flattened.some((val) => val.toLowerCase().includes(search1Lower)) : true;

            const matchSearch2 = search2Lower ? flattened.some((val) => val.toLowerCase().includes(search2Lower)) : true;

            return matchSearch1 && matchSearch2;
        });
    }, [data, search1Lower, search2Lower]);
}
