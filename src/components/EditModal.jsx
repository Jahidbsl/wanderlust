"use client";

import { authClient } from "@/lib/auth-client";
import { Map, Globe, Xmark } from "@gravity-ui/icons";
import {
  Button,
  Input,
  Label,
  Modal,
  TextField,
  Select,
  ListBox,
  TextArea,
} from "@heroui/react";
import { useRouter } from "next/navigation";

import { BiEditAlt } from "react-icons/bi";

export function EditModal({ destination }) {
  const router = useRouter();
  const {
    _id,
    imageUrl,
    destinationName,
    country,
    category,
    price,
    duration,
    departureDate,
    description,
  } = destination;

  const onSubmit = async (e) => {
    e.preventDefault();

    const formdata = new FormData(e.currentTarget);

    const destination = Object.fromEntries(formdata.entries());

    console.log(destination, "dest");
    const { data: tokenData } = await authClient.token();
    console.log(tokenData);
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/destination/${_id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        authorization: `Bearer ${tokenData?.token}`,
      },
      body: JSON.stringify(destination),
    });
    const data = await res.json();
    if (res.ok) {
      router.push(`/destinations/${_id}`);
    }
    console.log(data, "data");
  };

  return (
    <Modal>
      {/* The Trigger should be clearly separated from the Dialog content */}
      <Button
        variant="outline"
        className="rounded-xl font-medium border-zinc-200 hover:bg-zinc-50 gap-2"
      >
        <BiEditAlt className="size-4" /> Edit Details
      </Button>

      <Modal.Backdrop>
        <Modal.Container placement="center">
          <Modal.Dialog className="sm:max-w-2xl overflow-hidden rounded-3xl border-none bg-white shadow-2xl">
            <Modal.CloseTrigger className="absolute right-4 top-4 rounded-full p-2 hover:bg-zinc-100 transition-colors">
              <Xmark className="size-5 text-zinc-500" />
            </Modal.CloseTrigger>

            <Modal.Header className="flex flex-col items-center pt-8 pb-4 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Globe className="size-7" />
              </div>
              <Modal.Heading className="text-2xl font-bold tracking-tight text-zinc-900">
                Edit Destination
              </Modal.Heading>
              <p className="mt-2 text-balance px-8 text-sm text-zinc-500">
                Update the travel package details below. Changes will be
                reflected across the platform immediately.
              </p>
            </Modal.Header>

            <Modal.Body className="px-8 pb-8">
              <form
                onSubmit={onSubmit}
                className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5"
              >
                {/* Full Width Field */}
                <div className="md:col-span-2">
                  <TextField
                    defaultValue={destinationName}
                    name="destinationName"
                    isRequired
                  >
                    <Label className="text-zinc-700 font-medium mb-1.5 ml-1">
                      Destination Name
                    </Label>
                    <Input
                      placeholder="e.g. Bali Paradise Resort"
                      className="rounded-xl border-zinc-200 focus:border-blue-500 transition-all"
                    />
                  </TextField>
                </div>

                <TextField defaultValue={country} name="country" isRequired>
                  <Label className="text-zinc-700 font-medium mb-1.5 ml-1">
                    Country
                  </Label>
                  <Input placeholder="e.g. Indonesia" className="rounded-xl" />
                </TextField>

                <div className="flex flex-col-1">
                  <Select
                    defaultValue={category}
                    name="category"
                    isRequired
                    className="w-full"
                    placeholder="Select category"
                  >
                    <Label>Category</Label>
                    <Select.Trigger className="rounded-2xl">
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

                <TextField
                  defaultValue={price?.toString()}
                  name="price"
                  type="number"
                  isRequired
                >
                  <Label className="text-zinc-700 font-medium mb-1.5 ml-1">
                    Price (USD)
                  </Label>
                  <Input
                    type="number"
                    placeholder="1299"
                    className="rounded-xl"
                  />
                </TextField>

                <TextField defaultValue={duration} name="duration" isRequired>
                  <Label className="text-zinc-700 font-medium mb-1.5 ml-1">
                    Duration
                  </Label>
                  <Input
                    placeholder="7 Days / 6 Nights"
                    className="rounded-xl"
                  />
                </TextField>

                <TextField
                  defaultValue={departureDate}
                  name="departureDate"
                  type="date"
                  isRequired
                  className="md:col-span-1"
                >
                  <Label className="text-zinc-700 font-medium mb-1.5 ml-1">
                    Departure Date
                  </Label>
                  <Input type="date" className="rounded-xl" />
                </TextField>

                <TextField
                  defaultValue={imageUrl}
                  name="imageUrl"
                  isRequired
                  className="md:col-span-1"
                >
                  <Label className="text-zinc-700 font-medium mb-1.5 ml-1">
                    Cover Image URL
                  </Label>
                  <Input
                    type="url"
                    placeholder="https://..."
                    className="rounded-xl"
                  />
                </TextField>

                <div className="md:col-span-2">
                  <TextField
                    defaultValue={description}
                    name="description"
                    isRequired
                  >
                    <Label className="text-zinc-700 font-medium mb-1.5 ml-1">
                      Full Description
                    </Label>
                    <TextArea
                      placeholder="Share the unique highlights of this journey..."
                      className="rounded-xl min-h-[100px] py-3"
                    />
                  </TextField>
                </div>

                {/* Footer integrated inside form for better alignment */}
                <div className="md:col-span-2 flex items-center justify-end gap-3 mt-4 pt-6 border-t border-zinc-100">
                  <Button
                    slot="close"
                    variant="ghost"
                    className="rounded-xl px-6 text-zinc-500 hover:text-zinc-700"
                  >
                    Discard Changes
                  </Button>
                  <Button
                    slot="close"
                    type="submit"
                    className="rounded-xl px-8 bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-200 transition-all font-semibold"
                  >
                    Update Destination
                  </Button>
                </div>
              </form>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
