"use client";

import {Envelope} from "@gravity-ui/icons";
import {Button, FieldError, Input, Label, ListBox, Modal, Surface, TextArea, TextField,Select} from "@heroui/react";

const EidetDestination =({destination}) => {
    console.log('data asce',destination);
    const {_id} = destination;

    const onSubmit = async(e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const updatedestination = Object.fromEntries(formData.entries());
         console.log(updatedestination);

    // const res =await fetch(`http://localhost:5000/destination/${_id}`,{
    //   method: "PATCH",
    //   headers: {
    //     'content-type': 'application/json'
    //   },
    //   body: JSON.stringify(updatedestination)
    // })
      
     const res = await fetch(`http://localhost:5000/destination/${_id}`, {
  method: "PATCH",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(updatedestination),
});


    const data = await res.json()
    console.log("abar parci",data);
    
    
  }

  return (
    <Modal>
      <Button variant="secondary">Eidet</Button>
      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon className="bg-accent-soft text-accent-soft-foreground">
                <Envelope className="size-5" />
              </Modal.Icon>
              <Modal.Heading>eidet your dastination</Modal.Heading>
             
            </Modal.Header>
            <Modal.Body className="p-6">
              <Surface variant="default">
                <form
  onSubmit={onSubmit}
  className="w-full space-y-7 p-6 sm:p-8 md:p-10"
>
  {/* Divider */}
  <div className="h-px bg-gray-100" />

  {/* Form Fields */}
  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

    {/* Destination Name */}
    <div className="md:col-span-2">
      <TextField defaultValue={destination.destinationName} name="destinationName" >
        <Label className="mb-2 block text-sm font-semibold text-gray-700">
          Destination Name
        </Label>

        <Input
          placeholder=""
          className="h-14 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-base transition-all duration-300 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-50"
        />

        <FieldError />
      </TextField>
    </div>

    {/* Country */}
    <TextField defaultValue={destination.country} name="country" >
      <Label className="mb-2 block text-sm font-semibold text-gray-700">
        Country
      </Label>

      <Input
        placeholder=""
        className="h-14 rounded-xl border border-gray-200 bg-gray-50 px-4 text-base transition-all duration-300 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-50"
      />

      <FieldError />
    </TextField>

    {/* Category */}
    <div>
      <Select
        name="category"
      
        className="w-full"
        placeholder="Select category"
      >
        <Label className="mb-2 block text-sm font-semibold text-gray-700">
          Category
        </Label>

        <Select.Trigger className="h-14 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 transition-all duration-300 hover:border-gray-300 focus:border-cyan-500">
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
    <TextField defaultValue={destination.price} name="price" type="number" >
      <Label className="mb-2 block text-sm font-semibold text-gray-700">
        Price (USD)
      </Label>

      <Input
        type="number"
        placeholder=""
        className="h-14 rounded-xl border border-gray-200 bg-gray-50 px-4 text-base transition-all duration-300 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-50"
      />

      <FieldError />
    </TextField>

    {/* Duration */}
    <TextField defaultValue={destination.duration} name="duration" >
      <Label className="mb-2 block text-sm font-semibold text-gray-700">
        Duration
      </Label>

      <Input
        placeholder=""
        className="h-14 rounded-xl border border-gray-200 bg-gray-50 px-4 text-base transition-all duration-300 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-50"
      />

      <FieldError />
    </TextField>

    {/* Departure Date */}
    <div className="md:col-span-2">
      <TextField defaultValue={destination.departureDate} name="departureDate" type="date" >
        <Label className="mb-2 block text-sm font-semibold text-gray-700">
          Departure Date
        </Label>

        <Input
          type="date"
          className="h-14 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-base transition-all duration-300 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-50"
        />

        <FieldError />
      </TextField>
    </div>

    {/* Image URL */}
    <div className="md:col-span-2">
      <TextField defaultValue={destination.imageUrl} name="imageUrl">
        <Label className="mb-2 block text-sm font-semibold text-gray-700">
          Image URL
        </Label>

        <Input
          type="url"
          placeholder=""
          className="h-14 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-base transition-all duration-300 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-50"
        />

        <FieldError />
      </TextField>
    </div>

    {/* Description */}
    <div className="md:col-span-2">
      <TextField defaultValue={destination.description} name="description" isRequired>
        <Label className="mb-2 block text-sm font-semibold text-gray-700">
          Description
        </Label>

        <TextArea
          placeholder=""
          className="min-h-36 w-full resize-none rounded-2xl border border-gray-200 bg-gray-50 p-4 text-base transition-all duration-300 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-50"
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
      className="h-14 w-full rounded-xl border-0 bg-gradient-to-r from-cyan-500 to-blue-600 text-base font-bold text-white shadow-lg shadow-cyan-200 transition-all duration-300 hover:-translate-y-0.5 hover:from-cyan-600 hover:to-blue-700 hover:shadow-xl"
    >
      Add Destination
    </Button>
  </div>
</form>
              </Surface>
            </Modal.Body>
            <Modal.Footer>
              
              {/* <Button slot="close">Save</Button> */}
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
export default EidetDestination;