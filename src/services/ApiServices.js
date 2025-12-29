const BASE_URL = "https://binup-backend.onrender.com/api/v1"   
const Token="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjAxOWI2OWM1LTc2YmQtNzUyMS05MjJlLTUxNDAzMTQ1NTNlZSIsImNvbXBhbnlJZCI6IjAxOWI2OWM1LTk0Y2QtN2ZlOC04OTg5LTY0MGRiNTM5YWEzZCIsImlzQ29tcGFueU93bmVyIjpmYWxzZSwicm9sZUlkIjoiMDE5YjY5YzUtNWM1Yy03YmVjLWIwMTUtNjRlN2RhYWU3M2I4Iiwicm9sZU5hbWUiOiJDT01QQU5ZX0FETUlOIiwicGVybWlzc2lvbnMiOlsiVklFV19QUk9GSUxFIiwiU1dJVENIX0NPTVBBTlkiLCJWSUVXX1VTRVJTIiwiQ1JFQVRFX1VTRVJTIiwiVVBEQVRFX1VTRVJTIiwiREVMRVRFX1VTRVJTIiwiSU5WSVRFX1VTRVJTIiwiUkVNT1ZFX1VTRVJTIiwiQVNTSUdOX1JPTEVTIiwiVklFV19ST0xFUyIsIlZJRVdfQ09NUEFOWSIsIkNSRUFURV9DT01QQU5ZIiwiVVBEQVRFX0NPTVBBTlkiLCJERUxFVEVfQ09NUEFOWSIsIk1BTkFHRV9DT01QQU5ZX1NFVFRJTkdTIiwiVklFV19MT0NBVElPTlMiLCJDUkVBVEVfTE9DQVRJT05TIiwiVVBEQVRFX0xPQ0FUSU9OUyIsIkRFTEVURV9MT0NBVElPTlMiLCJWSUVXX0NVU1RPTUVSUyIsIkNSRUFURV9DVVNUT01FUlMiLCJVUERBVEVfQ1VTVE9NRVJTIiwiREVMRVRFX0NVU1RPTUVSUyIsIlZJRVdfU1VQUExJRVJTIiwiQ1JFQVRFX1NVUFBMSUVSUyIsIlVQREFURV9TVVBQTElFUlMiLCJERUxFVEVfU1VQUExJRVJTIiwiVklFV19BVFRSSUJVVEVTIiwiQ1JFQVRFX0FUVFJJQlVURVMiLCJVUERBVEVfQVRUUklCVVRFUyIsIkRFTEVURV9BVFRSSUJVVEVTIiwiVklFV19GSUxFUyIsIk1BTkFHRV9GSUxFUyIsIkNSRUFURV9ST0xFUyIsIlVQREFURV9ST0xFUyIsIkRFTEVURV9ST0xFUyIsIkFTU0lHTl9QRVJNSVNTSU9OUyIsIlZJRVdfUEVSTUlTU0lPTlMiLCJWSUVXX0RBVEEiLCJDUkVBVEVfREFUQSIsIlVQREFURV9EQVRBIiwiREVMRVRFX0RBVEEiLCJFWFBPUlRfREFUQSIsIlZJRVdfQVVESVRfTE9HUyIsIk1BTkFHRV9JTlRFR1JBVElPTlMiLCJNQU5BR0VfV0VCSE9PS1MiXSwiaWF0IjoxNzY3MDE5NzkzLCJleHAiOjE3NjcwMjE1OTN9.PRXet5McxG3pHGVYV1jdXrrziiPJFtrvxuxGPU1hwKk"

export const api = {
    getSuppliers: async (params) => {
            const queryParams = new URLSearchParams()
        if (params) {
            Object.keys(params).forEach(key => {
                if (params[key] !== undefined && params[key] !== null) {
                    queryParams.append(key, params[key])
                }
            })
        }
        const queryString = queryParams.toString()
        const url = queryString ? `${BASE_URL}/suppliers?${queryString}` : `${BASE_URL}/suppliers`
        
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${Token}`
            }
        })
        return response.json()
    },
    createSupplier: async (supplier) => {
        const response = await fetch(`${BASE_URL}/suppliers`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${Token}`
            },
            body: JSON.stringify(supplier)
        })
        return response.json()
    },
    getSupplier: async (id) => {
        const response = await fetch(`${BASE_URL}/suppliers/${id}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${Token}`
            }
        })
        return response.json()
    },
    updateSupplier: async (supplier) => {
        const response = await fetch(`${BASE_URL}/suppliers/${supplier.id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json', 
                'Authorization': `Bearer ${Token}`
            },
            body: JSON.stringify(supplier)
        })
        return response.json()
    }
}
