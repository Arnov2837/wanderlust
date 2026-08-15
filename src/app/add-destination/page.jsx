import { Button, FieldError, Input, Label, ListBox, TextArea, TextField,Select } from '@heroui/react';
import React from 'react';

const AddDestination = () => {
  return (
    <div className="rounded-3xl border border-gray-100 bg-white shadow-xl shadow-gray-200/50">
  <form className="space-y-8 p-6 md:p-10">

    {/* Header */}
    <div className="border-b border-gray-100 pb-6">
      <h2 className="text-2xl font-bold text-gray-900">
        Add New Destination
      </h2>

      <p className="mt-1 text-sm text-gray-500">
        Add a new destination and provide all the necessary information.
      </p>
    </div>

    {/* Form Fields */}
    <div className="grid grid-cols-1 gap-7 md:grid-cols-2">

      {/* Destination Name */}
      <div className="md:col-span-2">
        <TextField name="destinationName" isRequired>
          <Label className="mb-2 block text-sm font-semibold text-gray-700">
            Destination Name
          </Label>

          <Input
            placeholder="Bali Paradise"
            className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 transition focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-100"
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
          className="h-12 rounded-xl border border-gray-200 bg-gray-50 px-4 transition focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-100"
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

          <Select.Trigger className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 transition hover:border-gray-300 focus:border-cyan-500">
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
          className="h-12 rounded-xl border border-gray-200 bg-gray-50 px-4 transition focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-100"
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
          className="h-12 rounded-xl border border-gray-200 bg-gray-50 px-4 transition focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-100"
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
            className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 transition focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-100"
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
            className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 transition focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-100"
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
            className="min-h-36 w-full rounded-2xl border border-gray-200 bg-gray-50 p-4 transition focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-100"
          />

          <FieldError />
        </TextField>
      </div>

    </div>

    {/* Button */}
    <div className="border-t border-gray-100 pt-6">
      <Button
        type="submit"
        variant="outline"
        className="h-12 w-full rounded-xl border-0 bg-gradient-to-r from-cyan-500 to-blue-600 text-base font-semibold text-white shadow-lg shadow-cyan-200 transition-all duration-300 hover:-translate-y-0.5 hover:from-cyan-600 hover:to-blue-700 hover:shadow-xl"
      >
        Add Destination
      </Button>
    </div>

  </form>
</div>
  );
};

export default AddDestination;