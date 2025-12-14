export type TaskFilters = {
    TITLE?: string;
    DESCRIPTION?: string;
    TYPE?: string;
    FREQUENCY?: string;
    START_DATE?: Date | string;
    END_DATE?: Date | string;
    STREAK?: number;
}

export type UpdateTask = {
    title?: string;
    description?: string;
    type?: 'recorrente' | 'pontual';
    frequency?: 'daily' | 'weekly' | 'monthly';
    status?: 'pending' | 'completed' | 'missed';
    streak?: number;
    startDate?: Date | string;
    endDate?: Date | string;
}

export type CreateTask = {
    title: string;
    description?: string;
    type: 'recorrente' | 'pontual';
    frequency?: 'daily' | 'weekly' | 'monthly';
    streak?: number;
    startDate?: Date | string;
    endDate?: Date | string;
}

