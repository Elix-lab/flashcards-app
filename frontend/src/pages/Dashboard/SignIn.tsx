import { Button } from "#components/ui/button"

const SignIn = ()=> {
    return(
        <form
      className="flex flex-col justify-center gap-1.5 font-medium text-sm"
    >
      <span className="font-semibold uppercase text-base">
        Add Topic
      </span>
      {/* Topic Title */}
      <div className="flex flex-col gap-y-0.5">
        <div className="flex justify-between text-muted-foreground">
          <label
            htmlFor="title"
            className="px-1 after:content-['*'] after:ml-1 after:text-xs after:text-text-error"
          >
            Title
          </label>
        </div>
        <input
          type="text"
          name="title"
          id="title"
          className="border border-border rounded-lg bg-card px-3 py-2.5 h-10"
          required
        />
      </div>
      {/* Topic Description */}
      <div className="flex flex-col gap-y-0.5">
        <div className="flex justify-between text-muted-foreground">
          <label
            htmlFor="description"
            className="px-1 after:content-['*'] after:ml-1 after:text-xs after:text-text-error"
          >
            Description
          </label>
          {/* <span className="font-normal">
            {formData.description.length}/{descriptionMaxLength}
          </span> */}
        </div>
      </div>
      {/* Create Topic button */}
      <Button
        type="submit"
        className="mt-2 cursor-pointer"
        // disabled={isLoading || emptyInput || !sameData}
      >
        {/* {isLoading ? (
          <span className="text-2xl font-bold animate-pulse">
            <ImSpinner2 size={36} className="animate-spin" />
          </span>
        ) : (
          mode.charAt(0).toUpperCase() + mode.slice(1)
        )} */}
        Send
      </Button>
      </form>
    )
}

export default SignIn