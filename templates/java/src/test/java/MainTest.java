import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

import java.util.ArrayList;
import java.util.List;

public class MainTest {
    @Test
    public void partOneTest() {
        String input = """
                {{INPUT_1}}""";
        assertEquals(Main.partOne(new ArrayList<>(List.of(input.split("\n")))), {{ANSWER_1}});
    }

    @Test
    public void partTwoTest() {
        //**scaf**|String input = """
        //**scaf**|        {{INPUT_2}}""";
        //**scaf**|assertEquals(Main.partOne(List.of(input.split("\n"))), {{ANSWER_2}});
    }
}
