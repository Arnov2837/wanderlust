'use client'
import { Button, FieldError, Input, Label, ListBox, TextArea, TextField,Select } from '@heroui/react';
import React from 'react';

const AddDestination = () => {
    
  const onSubmit = async(e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const destination = Object.fromEntries(formData.entries())
    console.log(destination);

    const res =await fetch('http://localhost:5000/destination',{
      method: 'post',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify(destination)
    })

    const data = await res.json()
    console.log("parci",data);
    
    
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50 px-4 py-12">

  <div className="mx-auto w-full max-w-3xl">

    {/* Form Card */}
    <div className="overflow-hidden rounded-[28px] border border-gray-100 bg-white shadow-2xl shadow-gray-200/60">

      <form
       onSubmit={onSubmit}
      className="space-y-7 p-6 sm:p-8 md:p-10">

        {/* Header */}
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-2xl shadow-lg shadow-cyan-200">
            ✈️
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Add Destination
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
            Create a new travel destination and share an amazing
            experience with your travelers.
          </p>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-100" />

        {/* Form Fields */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

          {/* Destination Name */}
          <div className="md:col-span-2">
            <TextField name="destinationName" isRequired>
              <Label className="mb-2 block text-sm font-semibold text-gray-700">
                Destination Name
              </Label>

              <Input
                placeholder="Bali Paradise"
                className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm transition-all duration-300 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-50"
              />

              <FieldError />
            </TextField>
          </div>

          {/* Country */}
          <TextField name="country" isRequired>
            <Label className="mb-2 block text-sm font-semibold text-gray-700">
              Country
            </Label>

            <Input
              placeholder="Indonesia"
              className="h-12 rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm transition-all duration-300 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-50"
            />

            <FieldError />
          </TextField>

          {/* Category */}
          <div>
            <Select
              name="category"
              isRequired
              className="w-full"
              placeholder="Select category"
            >
              <Label className="mb-2 block text-sm font-semibold text-gray-700">
                Category
              </Label>

              <Select.Trigger className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 transition-all duration-300 hover:border-gray-300 focus:border-cyan-500">
                <Select.Value />
                <Select.Indicator />
              </Select.Trigger>

              <Select.Popover>
                <ListBox>
                  <ListBox.Item id="Beach" textValue="Beach">
                    Beach
                    <ListBox.ItemIndicator />
                  </ListBox.Item>

                  <ListBox.Item id="Mountain" textValue="Mountain">
                    Mountain
                    <ListBox.ItemIndicator />
                  </ListBox.Item>

                  <ListBox.Item id="City" textValue="City">
                    City
                    <ListBox.ItemIndicator />
                  </ListBox.Item>

                  <ListBox.Item id="Adventure" textValue="Adventure">
                    Adventure
                    <ListBox.ItemIndicator />
                  </ListBox.Item>

                  <ListBox.Item id="Cultural" textValue="Cultural">
                    Cultural
                    <ListBox.ItemIndicator />
                  </ListBox.Item>

                  <ListBox.Item id="Luxury" textValue="Luxury">
                    Luxury
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                </ListBox>
              </Select.Popover>
            </Select>
          </div>

          {/* Price */}
          <TextField name="price" type="number" isRequired>
            <Label className="mb-2 block text-sm font-semibold text-gray-700">
              Price (USD)
            </Label>

            <Input
              type="number"
              placeholder="1299"
              className="h-12 rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm transition-all duration-300 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-50"
            />

            <FieldError />
          </TextField>

          {/* Duration */}
          <TextField name="duration" isRequired>
            <Label className="mb-2 block text-sm font-semibold text-gray-700">
              Duration
            </Label>

            <Input
              placeholder="7 Days / 6 Nights"
              className="h-12 rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm transition-all duration-300 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-50"
            />

            <FieldError />
          </TextField>

          {/* Departure Date */}
          <div className="md:col-span-2">
            <TextField name="departureDate" type="date" isRequired>
              <Label className="mb-2 block text-sm font-semibold text-gray-700">
                Departure Date
              </Label>

              <Input
                type="date"
                className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm transition-all duration-300 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-50"
              />

              <FieldError />
            </TextField>
          </div>

          {/* Image URL */}
          <div className="md:col-span-2">
            <TextField name="imageUrl" isRequired>
              <Label className="mb-2 block text-sm font-semibold text-gray-700">
                Image URL
              </Label>

              <Input
                type="url"
                placeholder="https://example.com/bali-paradise.jpg"
                className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm transition-all duration-300 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-50"
              />

              <FieldError />
            </TextField>
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <TextField name="description" isRequired>
              <Label className="mb-2 block text-sm font-semibold text-gray-700">
                Description
              </Label>

              <TextArea
                placeholder="Describe the travel experience..."
                className="min-h-32 w-full resize-none rounded-2xl border border-gray-200 bg-gray-50 p-4 text-sm transition-all duration-300 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-50"
              />

              <FieldError />
            </TextField>
          </div>

        </div>

        {/* Submit */}
        <div className="pt-2">
          <Button
            type="submit"
            variant="outline"
            className="h-12 w-full rounded-xl border-0 bg-gradient-to-r from-cyan-500 to-blue-600 text-sm font-bold text-white shadow-lg shadow-cyan-200 transition-all duration-300 hover:-translate-y-0.5 hover:from-cyan-600 hover:to-blue-700 hover:shadow-xl"
          >
            Add Destination
          </Button>
        </div>

      </form>
    </div>

  </div>
</div>
  );
};
export default AddDestination;