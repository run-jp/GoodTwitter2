import { Logger } from "./logger"


const _logger = new Logger("react-util")


/**
 * Gets the page's view of an object.
 *
 * React keeps its data in expando properties of the page's DOM nodes. When
 * Tampermonkey runs this script in an isolated world (Firefox), those are only
 * visible through `wrappedJSObject`.
 */
export function pageView<T>(object: T): T {
    // @ts-ignore
    return object?.wrappedJSObject ?? object
}


/**
 * Gets React's internal node of an element (null as long as it is not hydrated).
 */
export function getFiber(element: Element): any {
    const el: any = pageView(element)
    const key = Object.keys(el).find(k => k.startsWith("__reactFiber$"))
    return key ? el[key] : null
}


/**
 * Gets the current state of X's store.
 * @param element any element of the app
 * @returns the state (page data, see pageView), or null if it couldn't be found
 */
export function getStoreState(element: Element): any | null {
    let fiber = element ? getFiber(element) : null
    while (fiber && !fiber.memoizedProps?.store?.getState && !fiber.memoizedProps?.value?.store?.getState)
        fiber = fiber.return
    const store = fiber?.memoizedProps.store ?? fiber?.memoizedProps.value.store
    return store?.getState() ?? null
}


export function reactPropExists(element: Element, propName: string): boolean {
    element = pageView(element)
    const key = Object.keys(element).find(e => e.startsWith("__reactProps"))

    if (!key)
        _logger.error(`Element has no react props: `, element)

    const reactProps = element[key] as ReactProps
    return _getReactPropByName(reactProps, propName)[0]
}

/**
 * Gets the current root fiber of the react app.
 *
 * Supports both react's legacy root (`_reactRootContainer`) and
 * the root created by `createRoot` (React 18+, `__reactContainer$<random>`), which x.com uses now.
 * @returns the root fiber, or null if it couldn't be found
 */
function getRootFiber(): any | null {
    const root = pageView(document.querySelector("#react-root"))
    if (!root)
        return null

    // @ts-ignore
    const legacyRoot = root._reactRootContainer?._internalRoot?.current
    if (legacyRoot)
        return legacyRoot

    // the container keeps the host root fiber it was created with. react swaps that fiber
    // with its alternate on every commit, so go through the fiber root to get the current one
    const key = Object.keys(root).find(e => e.startsWith("__reactContainer$"))
    const hostRoot = key ? root[key] : null
    return hostRoot?.stateNode?.current ?? hostRoot
}


function* recursiveComponents2(instance, element) {
    if (instance.stateNode == element)
        yield instance
    if (instance.sibling)
        yield* recursiveComponents2(instance.sibling, element)
    if (instance.child)
        yield* recursiveComponents2(instance.child, element)
}

export function getReactPropByName<T>(element: Element, propName: string, quiet = false): T | null {
    element = pageView(element)
    const key = Object.keys(element).find(e => e.startsWith("__reactProps"))

    if (!key) {
        if (!quiet)
            _logger.error(`Element has no react props: `, element)
        return null
    }

    const root = getRootFiber()
    if (!root) {
        if (!quiet)
            _logger.error("couldn't find the react root")
        return null
    }

    let result: [boolean, T | null] = [false, null]
    for (let component of recursiveComponents2(root, element)) {
        result = _getReactPropByName<T>(component.pendingProps, propName)
        if (result[0])
            break

        result = _getReactPropByName<T>(component.props || [], propName)
        if (result[0])
            break
    }

    if (!result[0] && !quiet)
        _logger.error(`Error getting react prop "${propName}" from element: `, element)

    return toScriptData(result[1])
}


/**
 * Copies data read from the page into this script's world.
 *
 * In an isolated world (see pageView), Firefox refuses many operations on page
 * objects (e.g. array methods or concat calling back into this script), so
 * plain data like tweets and users is copied. Functions are kept as they are.
 */
function toScriptData<T>(data: T): T {
    // @ts-ignore
    if (!document.wrappedJSObject || data == null || typeof data != "object")
        return data
    try {
        return JSON.parse(JSON.stringify(data))
    } catch (e) {
        _logger.warn("couldn't copy page data", e)
        return data
    }
}

export function getRootReactPropByName<T>(propName: string, quiet = false): T | null {
    const root = document.querySelector("#react-root")
    const component = getRootFiber()?.child
    if (!component) {
        if (!quiet)
            _logger.error(`Error getting react prop "${propName}": couldn't find the react root`)
        return null
    }

    let result: [boolean, T | null] = [false, null]
    result = _getReactPropByName<T>(component.pendingProps, propName)

    if (!result[0])
        result = _getReactPropByName<T>(component.props || [], propName)

    if (!result[0] && !quiet)
        _logger.error(`Error getting react prop "${propName}" from element:`, root, component)

    return result[1]
}


function _getReactPropByName<T>(reactProps: ReactProps, propName: string): [boolean, T | null] {
    const emptyResult: [boolean, T | null] = [false, null]
    if (!reactProps)
        return emptyResult

    if (Object.keys(reactProps).includes(propName))
        return [true, reactProps[propName] as T]

    if (!reactProps.children || typeof reactProps.children == "function")
        return emptyResult

    if (!Array.isArray(reactProps.children))
        return _getReactPropByName<T>(reactProps.children.props, propName)

    // Array.from: the children may be a page array (see pageView), whose own
    // methods can't call back into this script
    for (let e of Array.from(reactProps.children).flat().filter(e => !!e)) {
        const result = _getReactPropByName<T>(e.props, propName)
        if (result[0])
            return result
    }

    return emptyResult
}
