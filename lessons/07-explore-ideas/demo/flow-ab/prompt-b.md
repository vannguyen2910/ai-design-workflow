Build a clickable prototype for a food delivery app: the customer changes the delivery date of next week's meal box.

Flow narrative (draft):
1. Customer · opens "Next box" · sees the current date, the items and the cut-off time for changes.
2. Customer · taps "Change date" · if the cut-off has passed, sees why, and can only skip the following week instead.
3. App · shows only dates the warehouse can still fill.
4. Customer · picks a date · sees what changes (items that are not available that day, delivery fee).
5. Customer · confirms · the status is "Waiting for warehouse", not "Confirmed".
6. Warehouse · accepts or rejects. If it rejects, the old date stays and the customer is told why.
7. App · shows "Confirmed" with the new date and the new cut-off.
