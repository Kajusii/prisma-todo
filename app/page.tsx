"use client";

import { DialogHeader } from "@/components/ui/dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@radix-ui/react-dialog";
import { ChangeEvent, useEffect, useState } from "react";
type Todo = {
  id: string;
  todo: string;
};
const Page = () => {
  const [input, setInput] = useState("");
  const [alltodo, setAlltodo] = useState<Todo[]>([]);
  const [editedInput, seteditedInput] = useState("");
  const handleValue = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setInput(value);
  };

  const createTodo = async () => {
    await fetch("/api/user", {
      method: "POST",

      body: JSON.stringify({
        todo: input,
      }),
    });
    getTodo();
  };
  const getTodo = async () => {
    const alltodos = await fetch("/api/user", {
      method: "GET",
    });
    const response = await alltodos.json();
    setAlltodo(response);
  };
  useEffect(() => {
    getTodo();
  }, []);
  console.log(alltodo);
  const deleteTodo = async (todoid: string) => {
    const res = await fetch("/api/user", {
      method: "DELETE",
      body: JSON.stringify({
        id: todoid,
      }),
    });
    if (res.ok) {
      console.log("deleted");
    }
    getTodo();
  };
  const editTodo = async (todoid: string) => {
    await fetch("/api/user", {
      method: "PUT",
      body: JSON.stringify({
        todo: editedInput,
        id: todoid,
      }),
    });
    getTodo();
  };
  const handleEditValue = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    seteditedInput(value);
  };
  const deleteAllTask = async () => {
    await fetch("/api/deleteAlltask", {
      method: "DELETE",
    });
    getTodo();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0a0014] p-6 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-600/30 via-fuchsia-700/30 to-purple-800/30 blur-3xl opacity-70 animate-pulse"></div>

      <div className="relative bg-[#1a001f]/80 backdrop-blur-xl border border-pink-500/40 rounded-2xl shadow-[0_0_30px_#ff007f] p-8 w-full max-w-md z-10">
        <h1 className="text-4xl font-extrabold text-pink-400 mb-6 text-center tracking-widest drop-shadow-[0_0_10px_#ff00ff]">
          ⚡ KAJUSI TODO ⚡
        </h1>

        <div className="flex gap-3 mb-6">
          <input
            placeholder="Enter your next mission..."
            onChange={(e) => handleValue(e)}
            name="todo"
            className="flex-1 p-3 rounded-lg border border-pink-500/50 bg-[#2b0030] text-pink-200 placeholder-pink-400/70 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:shadow-[0_0_15px_#ff00ff]"
          />
          <button
            onClick={createTodo}
            disabled={input.length === 0}
            className={`px-4 py-2 rounded-lg font-semibold uppercase tracking-wide transition-all duration-300 ${
              input.length === 0
                ? "bg-gray-600 cursor-not-allowed text-gray-300"
                : "bg-pink-600 hover:bg-pink-700 text-white shadow-[0_0_15px_#ff00ff] hover:shadow-[0_0_25px_#ff00ff]"
            }`}
          >
            New
          </button>
        </div>

        <div className="space-y-3 max-h-60 overflow-y-auto scrollbar-thin scrollbar-thumb-pink-500 scrollbar-track-[#1a001f]">
          {alltodo.map((task, index) => (
            <div
              key={index}
              className="flex justify-between items-center bg-[#2b0030]/80 p-3 rounded-lg border border-pink-700/30 hover:border-pink-500 hover:shadow-[0_0_15px_#ff00ff] transition-all"
            >
              <span className="text-pink-200">{task.todo}</span>
              <Dialog>
                <DialogTrigger>
                  <button className="bg-gradient-to-r from-green-600 to-pink-700 hover:from-pink-600 hover:to-green-700 px-3 py-1 rounded-md text-sm font-semibold shadow-[0_0_10px_#ff007f] hover:shadow-[0_0_20px_#ff007f]">
                    edit
                  </button>
                </DialogTrigger>
                <DialogContent>
                  <input
                    placeholder="change your task name"
                    onChange={(e) => {
                      handleEditValue(e);
                    }}
                  />
                  <button
                    onClick={() => {
                      editTodo(task.id);
                    }}
                  >
                    Submit
                  </button>
                </DialogContent>
              </Dialog>

              <button
                className="bg-gradient-to-r from-red-600 to-pink-700 hover:from-pink-600 hover:to-red-700 px-3 py-1 rounded-md text-sm font-semibold shadow-[0_0_10px_#ff007f] hover:shadow-[0_0_20px_#ff007f]"
                onClick={() => deleteTodo(task.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={deleteAllTask}
            disabled={alltodo.length === 0}
            className={`px-6 py-2 rounded-lg font-bold tracking-wider transition-all duration-300 ${
              alltodo.length === 0
                ? "bg-gray-600 cursor-not-allowed text-gray-300"
                : "bg-pink-700 hover:bg-pink-800 shadow-[0_0_20px_#ff00ff] hover:shadow-[0_0_30px_#ff00ff]"
            }`}
          >
            Delete All
          </button>
        </div>
      </div>
    </div>
  );
};
export default Page;
