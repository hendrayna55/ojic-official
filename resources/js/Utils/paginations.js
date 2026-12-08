import React from 'react'

export const defaultPaginations = {
    current_page: 1,
    first_page_url: null,
    from: 1,
    last_page: 1,
    last_page_url: 1,
    links: [
        {
            "url": null,
            "label": "Previous",
            "page": null,
            "active": false
        },
        {
            "url": null,
            "label": "1",
            "page": 1,
            "active": true
        },
        {
            "url": null,
            "label": "Next",
            "page": null,
            "active": false
        }
    ],
    next_page_url: null,
    path: null,
    per_page: 10,
    prev_page_url: null,
    to: 0,
    total: 0,
}

export const newPagination = (data) => {
    return {
        current_page: data.current_page,
        first_page_url: data.first_page_url,
        from: data.from,
        last_page: data.last_page,
        last_page_url: data.last_page_url,
        links: data.links,
        next_page_url: data.next_page_url,
        path: data.path,
        per_page: data.per_page,
        prev_page_url: data.prev_page_url,
        to: data.to,
        total: data.total,
    }
}