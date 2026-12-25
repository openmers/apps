import { shop } from "@openmers/app"
import { Alert, Badge, Checkbox, Container, Empty, Heading, Skeleton, Text } from "@openmers/ui"
import { CircleCheck } from "@openmers/ui/icons"
import { useCallback, useEffect, useState } from "react"
import { wordsOf } from "./words"

type Item = {
  id: string
  name: string
  sku: string
  left: number
  ordered: { by: string; at: number } | null
}

export default function Page({ lang }: { lang: string }) {
  const words = wordsOf(lang)
  const [items, setItems] = useState<Item[]>()
  const [problem, setProblem] = useState<string>()
  const load = useCallback(async () => setItems((await shop.run("list")) as Item[]), [])
  useEffect(() => {
    load().catch((error: Error) => setProblem(error.message))
  }, [load])

  async function mark(id: string, ordered: boolean) {
    setProblem(undefined)
    try {
      await shop.run("mark", { id, ordered })
      await load()
    } catch (error) {
      setProblem((error as Error).message)
    }
  }

  const list = (title: string, shown: Item[]) =>
    shown.length > 0 ? (
      <Container className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <Heading level="h2">{title}</Heading>
          <Badge>{shown.length}</Badge>
        </div>
        <ul className="flex flex-col divide-y">
          {shown.map((item) => (
            <li key={item.id} className="flex items-center gap-3 py-3">
              <Checkbox
                aria-label={item.name}
                checked={item.ordered !== null}
                onCheckedChange={(on) => mark(item.id, on === true)}
              />
              <div className="flex min-w-0 flex-1 flex-col">
                <Text weight="plus">{item.name}</Text>
                <Text size="small" className="text-muted-foreground">
                  {item.ordered
                    ? `${words.by} ${item.ordered.by}, ${new Date(item.ordered.at).toLocaleDateString(lang)}`
                    : item.sku}
                </Text>
              </div>
              <Badge color={item.left <= 0 ? "red" : "orange"}>{`${item.left} ${words.left}`}</Badge>
            </li>
          ))}
        </ul>
      </Container>
    ) : null

  return (
    <div className="flex flex-col gap-4">
      <Heading level="h1">{words.title}</Heading>
      <Text className="text-muted-foreground">{words.hint}</Text>
      {problem ? <Alert variant="error">{problem}</Alert> : null}
      {!items && !problem ? <Skeleton className="h-40 w-full" /> : null}
      {items?.length === 0 ? (
        <Container>
          <Empty icon={CircleCheck} title={words.none} description={words.noneHint} />
        </Container>
      ) : null}
      {list(
        words.toOrder,
        (items ?? []).filter((item) => !item.ordered),
      )}
      {list(
        words.onOrder,
        (items ?? []).filter((item) => item.ordered),
      )}
    </div>
  )
}
