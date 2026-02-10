export interface StatusModel {
    max: number
    online: number
    list: {
        id: string
        name: string
    }[]
}