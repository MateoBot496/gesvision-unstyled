import React, { useState } from "react";
import { AutoComplete } from "primereact/autocomplete";
import { Button } from "primereact/button";

export default function BasicDemo() {
    // Para multiple, value debe ser array
    const [value, setValue] = useState<string[]>([]);
    const [items, setItems] = useState<string[]>([]);

    const search = (event: { query: string }) => {
        const defaultItems = ['Apple', 'Banana', 'Orange', 'Mango', 'Grapes'];

        if (!event.query) {
            setItems(defaultItems);
        } else {
            setItems(defaultItems.filter(item => item.toLowerCase().includes(event.query.toLowerCase())));
        }
    }

    return (
        <div className="p-4 flex justify-center hidden sm:flex svg-flex items-center gap-2">
            <AutoComplete
                multiple
                value={value}
                suggestions={items}
                completeMethod={search}
                onChange={(e) => setValue(e.value)}
                placeholder="Search fruits..."
                className="border-2 border-gray-300 rounded px-2 py-1 "
            />
            <Button className="gradient-button"> Empieza gratis </Button>
            <i className="hamburger flex md:hidden"> 
                <svg 
                    width="24" 
                    height="24" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                >
                    <line x1="4" x2="20" y1="12" y2="12" />
                    <line x1="4" x2="20" y1="6" y2="6" />
                    <line x1="4" x2="20" y1="18" y2="18" />
                </svg>
            </i>
        </div>
    )
}