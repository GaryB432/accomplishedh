type CommandArgs = {
  opts: unknown;
  today: unknown;
};
export async function refreshCommand({
  opts,
  today,
}: CommandArgs): Promise<void> {
  return new Promise((success) => {
    console.log("just use the make-connection script");
    success(void 0);
  });
}
