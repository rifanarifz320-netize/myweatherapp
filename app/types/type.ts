export interface weatherApp {
    location: location;
    current: current;
}

export interface location {
    name: string;
    region: string;
    country: string;
    lat: number;
    lon: number;
    tz_id: string;
    localtime_epoch: number;
    localtime: string;
}

export interface current {
    last_updated_epoch: number;
    last_updated: string;
    temp_c: number;
    temp_f: number;
    is_day: number;
    condition: condition;
}

export interface condition {
    text: string;
    icon: string;
    code: number;
}