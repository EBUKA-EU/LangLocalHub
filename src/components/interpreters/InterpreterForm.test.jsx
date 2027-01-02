import { screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { fakeBackend, fullRecord, openApp, reply } from "../../test/testApp";

const button = (name) => screen.getAllByRole("button", { name })[0];

async function openEdit(
  record = fullRecord,
  saveReply = () => reply(200, record),
) {
  const requests = fakeBackend({
    "GET /interpreters": () => reply(200, [record]),
    "GET /interpreters/a1": () => reply(200, record),
    "PATCH /interpreters/a1": saveReply,
  });
  const { user } = openApp("/admin/interpreters/a1/edit", { role: "admin" });
  await screen.findByLabelText("First Name");

  const save = async () => {
    await user.click(button("Save changes"));
    await waitFor(() =>
      expect(requests.some((r) => r.route.startsWith("PATCH"))).toBe(true),
    );
    return requests.find((r) => r.route.startsWith("PATCH")).body;
  };
  const replaceText = async (label, text) => {
    await user.clear(screen.getByLabelText(label));
    if (text) await user.type(screen.getByLabelText(label), text);
  };
  return { user, requests, save, replaceText };
}

describe("editing an interpreter", () => {
  it("sends existing calls with their id, and leaves dates to the backend", async () => {
    const { save } = await openEdit();

    const body = await save();

    const { call_date, ...callWithoutDate } = fullRecord.calls[0];
    expect(call_date).toBeTruthy();
    expect(body.calls).toEqual([callWithoutDate]);
    expect(body.badges).toEqual([{ badge_name: "CCHI" }]);
  });

  it("sends empty lists when the last badge and call are removed", async () => {
    const { user, save } = await openEdit();

    await user.click(button("Remove badge 1"));
    await user.click(button("Remove call 1"));

    expect(await save()).toMatchObject({ badges: [], calls: [] });
  });

  it("removes language pairs, but keeps at least one", async () => {
    const { user, save } = await openEdit({
      ...fullRecord,
      languages: [
        { native: "Spanish", target: "English" },
        { native: "Igbo", target: "English" },
      ],
    });

    await user.click(button("Remove language 1"));

    expect(button("Remove language 1").disabled).toBe(true);
    expect((await save()).languages).toEqual([
      { native: "Igbo", target: "English" },
    ]);
  });

  it("explains invalid values and sends nothing", async () => {
    const { user, requests, replaceText } = await openEdit();
    await replaceText("First Name", "   ");
    await replaceText("Email", "not-an-email");
    await replaceText("Professionalism", "101");
    await replaceText("Minutes", "-5");
    await replaceText("Client Rating, 1-5 (optional)", "6");

    await user.click(button("Save changes"));

    expect(await screen.findByText("First Name is required")).toBeTruthy();
    expect(screen.getByText("Invalid email")).toBeTruthy();
    expect(
      screen.getByText("Professionalism cannot be more than 100"),
    ).toBeTruthy();
    expect(screen.getByText("Minutes cannot be less than 0")).toBeTruthy();
    expect(screen.getByText("Client rating must be from 1 to 5")).toBeTruthy();
    expect(requests.some((r) => r.route.startsWith("PATCH"))).toBe(false);
  });

  it("keeps what was typed when the save fails", async () => {
    const { save, replaceText } = await openEdit(fullRecord, () =>
      reply(409, { message: "Email in use" }),
    );
    await replaceText("First Name", "Maria");

    await save();

    expect(await screen.findByText("Update failed: Email in use")).toBeTruthy();
    expect(screen.getByLabelText("First Name").value).toBe("Maria");
  });
});

describe("adding an interpreter", () => {
  it("sends the values in the backend's format", async () => {
    const requests = fakeBackend({
      "GET /interpreters": () => reply(200, []),
      "POST /interpreters": () => reply(201, { _id: "a2" }),
    });
    const { user } = openApp("/admin/interpreters/add", { role: "admin" });
    await screen.findByLabelText("First Name");
    const values = {
      "First Name": "Zoë",
      "Last Name": "O'Brien",
      Email: "zoe@example.com",
      "Interpreter Type": "legal",
      Country: "Canada",
      City: "Halifax",
      "Province/State": "NS",
      "Postal Code": "B3H",
      Native: "French",
      Target: "English",
    };
    for (const [label, text] of Object.entries(values)) {
      await user.type(screen.getByLabelText(label), text);
    }
    await user.clear(screen.getByLabelText("Accuracy"));
    await user.type(screen.getByLabelText("Accuracy"), "88");

    await user.click(button("Create"));

    expect(await screen.findByText("No interpreters found.")).toBeTruthy();
    expect(requests.find((r) => r.route === "POST /interpreters").body).toEqual(
      {
        first_name: "Zoë",
        last_name: "O'Brien",
        email: "zoe@example.com",
        type: "legal",
        is_active: true,
        address: {
          country: "Canada",
          city: "Halifax",
          province: "NS",
          postal_code: "B3H",
        },
        languages: [{ native: "French", target: "English" }],
        performance: { professionalism: 0, accuracy: 88 },
        badges: [],
        calls: [],
      },
    );
  });
});
